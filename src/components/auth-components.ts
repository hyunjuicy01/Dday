import { keyframes, styled } from "styled-components";

// 등장 애니메이션
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Wrapper = styled.div`
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;

    background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
    /* 주석해제하면 좀 더 컬러풀한 버전 */
    /* background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%); */

    padding: 50px 0px;
`;

export const Title = styled.h1`
    font-size: 42px;
    font-weight: 800;
    color: #333;
    margin-bottom: 20px;
    letter-spacing: -1px;
    animation: ${fadeIn} 0.5s ease-out;
`;

export const Form = styled.form`
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;
    max-width: 400px;

    /* 카드 디자인 적용 */
    background: rgba(255, 255, 255, 0.8);
    padding: 40px;
    border-radius: 20px;
    box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.05);
    backdrop-filter: blur(10px);
    animation: ${fadeIn} 0.8s ease-out;
`;

export const Input = styled.input`
    padding: 15px 20px;
    border-radius: 12px;
    border: 2px solid transparent;
    width: 100%;
    font-size: 16px;
    background-color: #f5f7f9;
    transition: all 0.3s ease;
    outline: none;

    /* 입력창 포커스 시 효과 */
    &:focus {
        background-color: white;
        border-color: #a1c4fd;
        box-shadow: 0 0 0 4px rgba(161, 196, 253, 0.1);
    }

    /* 제출 버튼 스타일 */
    &[type="submit"] {
        margin-top: 10px;
        cursor: pointer;
        font-weight: 700;
        background: linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%);
        color: white;
        border: none;

        &:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(161, 196, 253, 0.4);
        }

        &:active {
            transform: translateY(0);
        }
    }
`;

export const Error = styled.span`
    font-weight: 600;
    font-size: 14px;
    color: #ff6b6b;
    text-align: center;
    background-color: #fff0f0;
    padding: 8px 12px;
    border-radius: 8px;
    animation: ${fadeIn} 0.3s ease;
`;

export const Switcher = styled.span`
    margin-top: 25px;
    font-size: 14px;
    color: #666;

    a {
        color: #a1c4fd;
        font-weight: 700;
        text-decoration: none;
        margin-left: 5px;
        transition: color 0.3s;

        &:hover {
            color: #1d9bf0;
            text-decoration: underline;
        }
    }
`;
