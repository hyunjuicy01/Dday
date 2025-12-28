import { FirebaseError } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Error, Form, Input, Switcher, Title, Wrapper } from "../components/auth-components";
import GithubButton from "../components/github-btn";
import { auth } from "../firebase";

export default function CreateAccount() {
    const navigate = useNavigate();
    const [isLoading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {
            target: { name, value },
        } = e;
        if (name === "email") {
            setEmail(value);
        } else if (name === "password") {
            setPassword(value);
        }
    };
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        if (isLoading || email === "" || password === "") return;
        try {
            setLoading(true);
            await signInWithEmailAndPassword(auth, email, password);
            navigate("/");
        } catch (e) {
            // ▼▼▼▼▼ 여기부터 수정 ▼▼▼▼▼
            let errorMessage = "로그인에 실패했습니다.";
            if (e instanceof FirebaseError) {
                console.log(e.code); // 디버깅을 위해 에러 코드를 콘솔에 출력

                switch (e.code) {
                    case "auth/invalid-credential":
                    case "auth/user-not-found":
                    case "auth/wrong-password":
                        errorMessage = "이메일 또는 비밀번호가 일치하지 않습니다.";
                        break;
                    case "auth/invalid-email":
                        errorMessage = "올바르지 않은 이메일 형식입니다.";
                        break;
                    case "auth/too-many-requests":
                        errorMessage = "너무 많은 로그인 시도. 잠시 후 다시 시도해 주세요.";
                        break;
                    case "auth/internal-error":
                        errorMessage = "서버 오류. 잠시 후 다시 시도해 주세요.";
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
            <Title>My Diary</Title>
            <Form onSubmit={onSubmit}>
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
                <Input type="submit" value={isLoading ? "로딩중..." : "로그인"} />
            </Form>
            {error !== "" ? <Error>{error}</Error> : null}
            <Switcher>
                계정이 없으신가요? <Link to="/create-account">회원가입 &rarr;</Link>
            </Switcher>
            <GithubButton />
        </Wrapper>
    );
}
