import styled from "styled-components";
import type { TransportTypes } from "../../../FollowerCard/types";

export const Container = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isOnline",
})<{ isOnline: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 15px 20px 23px 20px;
  background-color: var(--white);
  border-radius: 20px;

  & .follower-card-submit-btn {
    border-radius: 25px;
    max-width: 230px;
    width: 100%;
    height: 40px;
    background-color: var(--basic-yellow);
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 17px;

    line-height: 17px;
    text-transform: uppercase;
    text-align: center;
    color: var(--basic-blue);
  }

  &::before {
    content: "";
    position: absolute;
    height: 6px;
    width: 6px;
    top: 22.8px;
    right: 22px;
    border-radius: 50%;
    background-color: ${({ isOnline }) =>
      isOnline ? "var(--special-green)" : "var(--status-offline)"};
  }
`;

export const Header = styled("div")`
  position: relative;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;

  & .tag-title {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 15px;

    line-height: 18px;
    color: var(--special-grey);
  }
`;

export const AvatarContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLiked",
})<{ isLiked: boolean }>`
  display: flex;
  gap: 16px;
  margin-bottom: 14px;

  & .avatar-container {
    position: relative;
    &::before {
      content: "";
      position: absolute;
      display: block;
      height: 30px;
      width: 30px;
      top: 40px;
      right: -9px;
      background-image: ${({ isLiked }) =>
        isLiked
          ? `url("data:image/svg+xml,%3Csvg width='31' height='31' viewBox='0 0 31 31' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='15.3192' cy='15.3561' rx='15.3192' ry='15.3561' fill='%23F9EAEA'/%3E%3Cg clip-path='url(%23clip0_63_105)'%3E%3Cpath d='M12.2554 9.98145C13.9481 9.98145 15.3192 11.3289 15.3192 12.9912C15.3192 11.3289 16.6903 9.98145 18.383 9.98145C20.0758 9.98145 21.4469 11.3289 21.4469 12.9912C21.4469 15.4966 18.9697 16.3803 15.6194 20.3683C15.5826 20.4121 15.5366 20.4473 15.4847 20.4714C15.4329 20.4956 15.3764 20.5081 15.3192 20.5081C15.262 20.5081 15.2055 20.4956 15.1537 20.4714C15.1018 20.4473 15.0558 20.4121 15.0189 20.3683C11.6686 16.3803 9.19153 15.4966 9.19153 12.9912C9.19153 11.3289 10.5626 9.98145 12.2554 9.98145Z' fill='%23F02323'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_63_105'%3E%3Crect width='12.2553' height='12.2849' fill='white' transform='translate(9.19153 9.21362)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A")`
          : `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='15' cy='15' r='15' fill='%23E2E5F2'/%3E%3Cg clip-path='url(%23clip0_86_5049)'%3E%3Cg opacity='0.5'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M15 13.8746L15.6705 12.4653C15.837 12.1164 16.1257 11.6146 16.5345 11.2089C16.9365 10.8095 17.418 10.5377 18 10.5377C19.257 10.5377 20.25 11.5823 20.25 12.8379C20.25 13.7919 19.8345 14.4654 18.849 15.4926C18.5962 15.7557 18.3083 16.0401 17.9895 16.3536C17.1585 17.1729 16.125 18.1922 15 19.555C13.875 18.1922 12.8415 17.1729 12.0105 16.3536C11.6917 16.0401 11.403 15.755 11.151 15.4926C10.1655 14.4654 9.75 13.7919 9.75 12.8379C9.75 11.5823 10.743 10.5377 12 10.5377C12.582 10.5377 13.0635 10.8095 13.4655 11.2089C13.8743 11.6146 14.163 12.1164 14.3295 12.4653L15 13.8746ZM15.294 20.4066C15.2579 20.4515 15.2129 20.4876 15.1621 20.5124C15.1113 20.5372 15.056 20.55 15 20.55C14.944 20.55 14.8887 20.5372 14.8379 20.5124C14.7871 20.4876 14.7421 20.4515 14.706 20.4066C13.5052 18.9083 12.4185 17.837 11.5238 16.9555C9.975 15.428 9 14.4678 9 12.8379C9 11.1325 10.3425 9.75 12 9.75C13.2 9.75 14.0392 10.5771 14.553 11.3318C14.748 11.6193 14.8965 11.8958 15 12.1132C15.1297 11.8411 15.2792 11.5799 15.447 11.3318C15.9607 10.5763 16.8 9.75 18 9.75C19.6575 9.75 21 11.1325 21 12.8379C21 14.4678 20.025 15.428 18.4763 16.9555C17.5815 17.8377 16.4948 18.9091 15.294 20.4058V20.4066Z' fill='%23192144'/%3E%3C/g%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_86_5049'%3E%3Crect width='12' height='12' fill='white' transform='translate(9 9)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A")`};
    }
  }

  & .avatar {
    display: block;
    height: 70px;
    width: 70px;
    border-radius: 50%;
  }
`;

export const TitleContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 8.6px;
  width: 100px;

  & .title {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 20px;

    line-height: 20px;
    color: var(--basic-blue-light);
  }

  & .amount-of-likes {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 14px;

    line-height: 16px;
    text-transform: uppercase;
    color: var(--basic-blue);
  }
`;

export const TagsList = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-left: 8px;
  margin-bottom: 15.85px;
`;

export const TitleSectionContainer = styled("div")`
  display: flex;
  justify-content: space-between;
  position: relative;

  & .title-text {
    position: relative;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 15px;

    line-height: 16px;
    color: var(--special-grey);
    z-index: 9;
    padding: 0 10px;
    background-color: var(--white);
  }
`;

export const TitleContainerPattern = styled("div")`
  position: absolute;
  z-index: 8;
  left: -20px;
  top: 10px;
  height: 1px;
  width: 100vw;
  background-color: var(--second-main-color);
`;

export const CountriesList = styled("div")`
  display: flex;
  flex-direction: column;
  margin-top: 18.5px;
  margin-bottom: 12px;
  gap: 10px;
`;

export const CountryItem = styled("div")`
  display: flex;
  gap: 14px;

  & .country-title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 15px;

    line-height: 16px;
    text-transform: uppercase;
    color: var(--basic-blue-light);
  }
`;

export const ProfileFooterData = styled("div")`
  display: flex;
  justify-content: space-between;
  margin-bottom: 13px;

  & .user-badge {
    margin-top: 10px;
  }
`;

export const TransportType = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background-color: var(--second-main-color);
  width: 32px;
  height: 32px;
`;

export const TransportContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "transportTypes",
})<{ transportTypes: TransportTypes }>`
  display: flex;
  justify-content: flex-start;
  margin-top: 16px;
  & .Air {
    opacity: ${({ transportTypes }) => (transportTypes.Air ? "1" : "0.15")};
  }

  & .Bus {
    opacity: ${({ transportTypes }) => (transportTypes.Bus ? "1" : "0.15")};
  }

  & .Bicycle {
    opacity: ${({ transportTypes }) => (transportTypes.Bicycle ? "1" : "0.15")};
  }

  & .Run {
    opacity: ${({ transportTypes }) => (transportTypes.Run ? "1" : "0.15")};
  }

  & img {
    width: 17px;
    height: 17px;
  }
`;
