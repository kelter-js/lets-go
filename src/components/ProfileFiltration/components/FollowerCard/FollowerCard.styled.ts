import styled from "styled-components";
import type { TransportTypes } from "../../../FollowerCard/types";
import { device } from "../../../../helpers";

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

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 35px 25px 25px 35px;

    &::before {
      display: none;
    }

    & .follower-card-submit-btn {
      max-width: 150px;
      width: 100%;
      height: 50px;
      font-weight: 700;
      font-size: 20px;

      line-height: 20px;
    }
  }

  @media ${device.desktop} {
    flex-direction: row;
    justify-content: space-between;
    height: 285px;
    min-width: 949px;
    padding: 46px 43px 42px 339px;

    &::before {
      display: none;
    }

    & .follower-card-submit-btn {
      max-width: 150px;
      width: 100%;
      height: 50px;
      font-weight: 700;
      font-size: 20px;

      line-height: 20px;
    }
  }
`;

export const ProfileDataContainer = styled("div")`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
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

  @media ${device.tablet} and ${device.maxTablet} {
    & .tag-title {
      font-size: 20px;
      line-height: 23px;
      color: var(--black);
    }
  }

  @media ${device.desktop} {
    position: static;

    & .tag-title {
      font-size: 20px;
      line-height: 23px;
      color: var(--black);
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 29px;
    margin-bottom: 22px;

    & .avatar {
      height: 190px;
      width: 190px;
      border-radius: 20px;
    }

    & .avatar-container {
      &::before {
        display: none;
      }
    }
  }

  @media ${device.desktop} {
    margin-bottom: 0px;
    gap: 0px;

    & .avatar-container {
      position: static;
    }

    & .avatar {
      position: absolute;
      top: 0px;
      left: 0px;
      height: 285px;
      width: 285px;
      border-radius: 0px;
    }

    & .avatar-container {
      &::before {
        display: none;
      }
    }
  }
`;

export const TitleContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isOnline",
})<{ isOnline: boolean }>`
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

  @media ${device.tablet} and ${device.maxTablet} {
    width: 100%;
    gap: 0px;

    & .title {
      position: relative;
      width: max-content;
      font-size: 30px;
      line-height: 30px;
      margin-bottom: 19px;

      &::before {
        content: "";
        position: absolute;
        height: 9px;
        width: 9px;
        top: 11px;
        right: -30px;
        border-radius: 50%;
        background-color: ${({ isOnline }) =>
          isOnline ? "var(--special-green)" : "var(--status-offline)"};
      }
    }

    & .amount-of-likes {
      font-size: 20px;
      line-height: 20px;
    }
  }

  @media ${device.desktop} {
    width: 100%;
    max-width: 256px;
    gap: 0px;

    & .title {
      position: relative;
      width: max-content;
      font-size: 30px;
      line-height: 30px;
      margin-bottom: 20px;

      &::before {
        content: "";
        position: absolute;
        height: 9px;
        width: 9px;
        top: 11px;
        left: -26px;
        border-radius: 50%;
        background-color: ${({ isOnline }) =>
          isOnline ? "var(--special-green)" : "var(--status-offline)"};
      }
    }

    & .amount-of-likes {
      font-size: 20px;
      line-height: 20px;
    }
  }
`;

export const TagsList = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-left: 8px;
  margin-bottom: 15.85px;

  @media ${device.tablet} and ${device.maxTablet} {
    width: 61%;
    margin-bottom: 41px;
    margin-left: 0px;
  }

  @media ${device.desktop} {
    width: 89%;
    margin-bottom: 45px;
    margin-left: 0px;
  }
`;

export const SubmitTabletContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLiked",
})<{ isLiked: boolean }>`
  position: relative;
  display: flex;
  gap: 57px;
  align-items: center;

  &::before {
    content: "";
    position: absolute;
    display: block;
    height: 50px;
    width: 50px;
    top: 0px;
    left: 150px;
    background-image: ${({ isLiked }) =>
      isLiked
        ? `url("data:image/svg+xml,%3Csvg width='51' height='50' viewBox='0 0 51 50' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='25.0364' cy='25' rx='25.0364' ry='25' fill='%23F9EAEA'/%3E%3Cg clip-path='url(%23clip0_1369_3101)'%3E%3Cpath d='M20.0291 16.25C22.7957 16.25 25.0364 18.4438 25.0364 21.15C25.0364 18.4438 27.2772 16.25 30.0437 16.25C32.8102 16.25 35.051 18.4438 35.051 21.15C35.051 25.2288 31.0026 26.6675 25.5271 33.16C25.4668 33.2313 25.3917 33.2886 25.3069 33.3279C25.2222 33.3672 25.1299 33.3876 25.0364 33.3876C24.943 33.3876 24.8506 33.3672 24.7659 33.3279C24.6811 33.2886 24.606 33.2313 24.5457 33.16C19.0702 26.6675 15.0219 25.2288 15.0219 21.15C15.0219 18.4438 17.2626 16.25 20.0291 16.25Z' fill='%23F02323'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_1369_3101'%3E%3Crect width='20.0291' height='20' fill='white' transform='translate(15.0219 15)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A")`
        : `url("data:image/svg+xml,%3Csvg width='51' height='50' viewBox='0 0 51 50' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='25.0364' cy='25' rx='25.0364' ry='25' fill='%23E2E5F2'/%3E%3Cg clip-path='url(%23clip0_1369_3183)'%3E%3Cg opacity='0.5'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M25.0364 23.1244L26.1555 20.7756C26.4334 20.194 26.9154 19.3576 27.5976 18.6815C28.2686 18.0159 29.0723 17.5629 30.0437 17.5629C32.1417 17.5629 33.7991 19.3038 33.7991 21.3966C33.7991 22.9865 33.1056 24.109 31.4607 25.8211C31.0389 26.2596 30.5582 26.7335 30.0262 27.2561C28.6391 28.6215 26.9141 30.3204 25.0364 32.5917C23.1587 30.3204 21.4337 28.6215 20.0467 27.2561C19.5146 26.7335 19.0327 26.2583 18.6121 25.8211C16.9672 24.109 16.2737 22.9865 16.2737 21.3966C16.2737 19.3038 17.9311 17.5629 20.0291 17.5629C21.0005 17.5629 21.8042 18.0159 22.4752 18.6815C23.1574 19.3576 23.6394 20.194 23.9173 20.7756L25.0364 23.1244ZM25.5271 34.0109C25.4668 34.0858 25.3917 34.146 25.3069 34.1873C25.2222 34.2286 25.1299 34.25 25.0364 34.25C24.943 34.25 24.8506 34.2286 24.7659 34.1873C24.6811 34.146 24.606 34.0858 24.5457 34.0109C22.5415 31.5138 20.7276 29.7283 19.2342 28.2591C16.6492 25.7134 15.0219 24.113 15.0219 21.3966C15.0219 18.5541 17.2626 16.25 20.0291 16.25C22.032 16.25 23.4328 17.6285 24.2903 18.8863C24.6158 19.3655 24.8637 19.8263 25.0364 20.1887C25.253 19.7352 25.5024 19.2998 25.7825 18.8863C26.64 17.6272 28.0408 16.25 30.0437 16.25C32.8102 16.25 35.051 18.5541 35.051 21.3966C35.051 24.113 33.4236 25.7134 30.8386 28.2591C29.3452 29.7296 27.5313 31.5151 25.5271 34.0096V34.0109Z' fill='%23192144'/%3E%3C/g%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_1369_3183'%3E%3Crect width='20.0291' height='20' fill='white' transform='translate(15.0219 15)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E%0A")`};
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    & .title-text {
      left: 45px;
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    left: -35px;
  }
`;

export const CountriesList = styled("div")`
  display: flex;
  flex-direction: column;
  margin-top: 18.5px;
  margin-bottom: 12px;
  gap: 10px;

  @media ${device.tablet} and ${device.maxTablet} {
    flex-direction: row;
    margin-top: 19px;
    margin-bottom: 0px;
    gap: 30px;
  }

  @media ${device.desktop} {
    margin: 0px;
    gap: 14px;
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    gap: 11px;
    align-items: flex-end;

    & .country-title {
      font-size: 20px;
      line-height: 20px;
    }
  }

  @media ${device.desktop} {
    align-items: center;
    gap: 18px;

    & .country-title {
      font-size: 20px;
      line-height: 20px;
    }
  }
`;

export const ProfileFooterData = styled("div")`
  display: flex;
  justify-content: space-between;
  margin-bottom: 13px;

  & .user-badge {
    margin-top: 10px;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: absolute;
    top: 38px;
    right: 25px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 15px;

    & .user-badge {
      margin-top: 0px;
    }
  }

  @media ${device.desktop} {
    align-items: center;
    gap: 44px;
    margin-bottom: 0px;

    & .user-badge {
      margin-top: 0px;
    }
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

  @media ${device.tablet} and ${device.maxTablet} {
    background-color: unset;
    border-radius: unset;
  }

  @media ${device.desktop} {
    background-color: unset;
    border-radius: unset;
  }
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

  @media ${device.tablet} and ${device.maxTablet} {
    flex-direction: column;

    margin-top: 0px;

    & img {
      width: 26px;
      height: 26px;
    }
  }

  @media ${device.desktop} {
    margin-top: 0px;

    & img {
      width: 22px;
      height: 24px;
    }
  }
`;
