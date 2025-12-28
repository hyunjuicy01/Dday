import { addDoc, collection, updateDoc } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { useState } from "react";
import { keyframes, styled } from "styled-components"; // keyframes 추가
import { auth, db, storage } from "../firebase";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;

    /* 카드 디자인 */
    background: rgba(255, 255, 255, 0.8);
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.05);
    backdrop-filter: blur(10px);
    animation: ${fadeIn} 0.5s ease-out;
    margin-bottom: 20px; /* 리스트와의 간격 */
`;

const TextArea = styled.textarea`
    padding: 20px;
    border-radius: 12px;
    border: 2px solid transparent;
    width: 100%;
    font-size: 16px;
    background-color: #f5f7f9; /* 연한 회색 배경 */
    color: #333; /* 글자색 진하게 변경 */
    transition: all 0.3s ease;
    outline: none;
    resize: none;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu,
        Cantarell, "Open Sans", "Helvetica Neue", sans-serif;

    &::placeholder {
        color: #aaa;
        font-size: 16px;
    }

    &:focus {
        background-color: white;
        border-color: #a1c4fd;
        box-shadow: 0 0 0 4px rgba(161, 196, 253, 0.1);
    }
`;

const AttachFileButton = styled.label`
    padding: 12px 0px;
    color: #a1c4fd;
    text-align: center;
    border-radius: 12px;
    border: 2px solid #a1c4fd;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    background-color: white;
    transition: all 0.3s ease;

    &:hover {
        background-color: #f0f7ff;
        transform: translateY(-2px);
        box-shadow: 0 4px 10px rgba(161, 196, 253, 0.2);
    }
`;

const AttachFileInput = styled.input`
    display: none;
`;

const SubmitBtn = styled.input`
    margin-top: 5px;
    background: linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%); /* 그라데이션 */
    color: white;
    border: none;
    padding: 12px 0px;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover,
    &:active {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(161, 196, 253, 0.4);
    }
`;

export default function PostTweetForm() {
    const [isLoading, setLoading] = useState(false);
    const [tweet, setTweet] = useState("");
    const [file, setFile] = useState<File | null>(null);

    const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setTweet(e.target.value);
    };

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target;
        if (files && files.length === 1) {
            setFile(files[0]);
        }
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const user = auth.currentUser;
        if (!user || isLoading || tweet === "" || tweet.length > 180) return;
        try {
            setLoading(true);
            const doc = await addDoc(collection(db, "tweets"), {
                tweet,
                createdAt: Date.now(),
                username: user.displayName || "Anonymous",
                userId: user.uid,
            });
            if (file) {
                const locationRef = ref(storage, `tweets/${user.uid}/${doc.id}`);
                const result = await uploadBytes(locationRef, file);
                const url = await getDownloadURL(result.ref);
                await updateDoc(doc, {
                    photo: url,
                });
            }
            setTweet("");
            setFile(null);
        } catch (e) {
            console.log(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form onSubmit={onSubmit}>
            <TextArea
                required
                rows={5}
                maxLength={180}
                onChange={onChange}
                value={tweet}
                placeholder="오늘 어떤 하루를 보냈나요?"
            />
            <AttachFileButton htmlFor="file">
                {file ? "사진 추가됨 ✅" : "사진 추가하기 📷"}
            </AttachFileButton>
            <AttachFileInput onChange={onFileChange} type="file" id="file" accept="image/*" />
            <SubmitBtn type="submit" value={isLoading ? "업로드중..." : "다이어리 업로드"} />
        </Form>
    );
}
