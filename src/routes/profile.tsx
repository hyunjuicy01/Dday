import { updateProfile } from "firebase/auth";
import { collection, getDocs, limit, orderBy, query, where } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { useEffect, useState } from "react";
import { keyframes, styled } from "styled-components"; // keyframes 추가
import { ITweet } from "../components/timeline";
import Tweet from "../components/tweet";
import { auth, db, storage } from "../firebase";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Wrapper = styled.div`
    min-height: 100vh;
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 100%;

    /* 세련된 파스텔 그라데이션 배경 */
    background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);

    padding: 50px 20px;
    gap: 20px;
`;

const ProfileCard = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 100%;
    max-width: 400px;

    /* 글래스모피즘 카드 디자인 */
    background: rgba(255, 255, 255, 0.8);
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.05);
    backdrop-filter: blur(10px);
    animation: ${fadeIn} 0.5s ease-out;
`;

const AvatarUpload = styled.label`
    width: 80px;
    height: 80px;
    overflow: hidden;
    border-radius: 50%;

    background: linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%);

    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 3px solid white;
    box-shadow: 0 5px 15px rgba(161, 196, 253, 0.4);
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.05);
    }

    svg {
        width: 40px;
        color: white;
    }
`;

const AvatarImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

const AvatarInput = styled.input`
    display: none;
`;

const Name = styled.span`
    font-size: 24px;
    font-weight: 800;
    color: #333;
    letter-spacing: -0.5px;
`;

const Tweets = styled.div`
    display: flex;
    width: 100%;
    max-width: 400px;
    flex-direction: column;
    gap: 15px;
    animation: ${fadeIn} 0.8s ease-out;
`;

const EmptyMessage = styled.div`
    text-align: center;
    color: #999;
    font-size: 14px;
    margin-top: 20px;
`;

export default function Profile() {
    const user = auth.currentUser;
    const [avatar, setAvatar] = useState(user?.photoURL);
    const [tweets, setTweets] = useState<ITweet[]>([]);

    const onAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target;
        if (!user) return;
        if (files && files.length === 1) {
            const file = files[0];
            const locationRef = ref(storage, `avatars/${user?.uid}`);
            const result = await uploadBytes(locationRef, file);
            const avatarUrl = await getDownloadURL(result.ref);
            setAvatar(avatarUrl);
            await updateProfile(user, {
                photoURL: avatarUrl,
            });
        }
    };

    const fetchTweets = async () => {
        const tweetQuery = query(
            collection(db, "tweets"),
            where("userId", "==", user?.uid),
            orderBy("createdAt", "desc"),
            limit(25)
        );
        const snapshot = await getDocs(tweetQuery);
        const tweets = snapshot.docs.map((doc) => {
            const { tweet, createdAt, userId, username, photo } = doc.data();
            return {
                tweet,
                createdAt,
                userId,
                username,
                photo,
                id: doc.id,
            };
        });
        setTweets(tweets);
    };

    useEffect(() => {
        fetchTweets();
    }, []);

    return (
        <Wrapper>
            <ProfileCard>
                <AvatarUpload htmlFor="avatar">
                    {avatar ? (
                        <AvatarImg src={avatar} />
                    ) : (
                        <svg
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                        </svg>
                    )}
                </AvatarUpload>
                <AvatarInput onChange={onAvatarChange} id="avatar" type="file" accept="image/*" />
                <Name>{user?.displayName ?? "Anonymous"}</Name>
            </ProfileCard>

            <Tweets>
                {tweets.length > 0 ? (
                    tweets.map((tweet) => <Tweet key={tweet.id} {...tweet} />)
                ) : (
                    <EmptyMessage>아직 작성한 트윗이 없습니다.</EmptyMessage>
                )}
            </Tweets>
        </Wrapper>
    );
}
