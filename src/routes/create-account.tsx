import { FirebaseError } from "firebase/app";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Error, Form, Input, Switcher, Title, Wrapper } from "../components/auth-components";
import GithubButton from "../components/github-btn";
import { auth } from "../firebase";

export default function CreateAccount() {
    const navigate = useNavigate();
    const [isLoading, setLoading] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {
            target: { name, value },
        } = e;
        if (name === "name") {
            setName(value);
        } else if (name === "email") {
            setEmail(value);
        } else if (name === "password") {
            setPassword(value);
        }
    };
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        if (isLoading || name === "" || email === "" || password === "") return;
        try {
            setLoading(true);
            const credentials = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(credentials.user, {
                displayName: name,
            });
            navigate("/");
        } catch (e) {
            let errorMessage = "회원가입에 실패했습니다.";
            if (e instanceof FirebaseError) {
                console.log(e.code); // 디버깅을 위해 에러 코드를 콘솔에 출력

                switch (e.code) {
                    case "auth/email-already-in-use":
                        errorMessage = "이미 사용 중인 이메일입니다.";
                        break;
                    case "auth/weak-password":
                        errorMessage = "비밀번호는 6자리 이상이어야 합니다.";
                        break;
                    case "auth/invalid-email":
                        errorMessage = "올바르지 않은 이메일 형식입니다.";
                        break;
                    case "auth/internal-error":
                        errorMessage = "서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
                        break;
                    default:
                        errorMessage = "알 수 없는 오류가 발생했습니다.";
                }
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };
    return (
        <Wrapper>
            <Title>MyDiary 회원가입</Title>
            <Form onSubmit={onSubmit}>
                <Input
                    onChange={onChange}
                    name="name"
                    value={name}
                    placeholder="이름"
                    type="text"
                    required
                />
                <Input
                    onChange={onChange}
                    name="email"
                    value={email}
                    placeholder="이메일"
                    type="email"
                    required
                />
                <Input
                    onChange={onChange}
                    value={password}
                    name="password"
                    placeholder="비밀번호"
                    type="password"
                    required
                />
                <Input type="submit" value={isLoading ? "로딩중..." : "회원가입"} />
            </Form>
            {error !== "" ? <Error>{error}</Error> : null}
            <Switcher>
                이미 계정이 있으신가요? <Link to="/login">로그인 &rarr;</Link>
            </Switcher>
            <GithubButton />
        </Wrapper>
    );
}
