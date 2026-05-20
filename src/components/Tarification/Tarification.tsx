import {
  Container,
  ProfileData,
  TarificationTermsContainer,
} from "./Tarification.styled";
import { Icon } from "../Icon";
import { Typography } from "../common/Typography";
import { TarificationTerm } from "./components/TarificationTerm/TarificationTerm";
import { TARIFFICATION_TERMS_LIST } from "./constants";

export const Tarification = () => (
  <Container>
    <ProfileData>
      <Typography className="profile-data">Добавьте свой профиль</Typography>
      <Icon iconName="/icons/rates.svg" className="rates" />
    </ProfileData>

    <TarificationTermsContainer>
      {TARIFFICATION_TERMS_LIST.map((tariffication, index, self) => (
        <TarificationTerm
          {...tariffication}
          index={index + 1}
          isLast={self.length - 1 === index}
        />
      ))}
    </TarificationTermsContainer>

    <button className="show-tariffs-btn">
      <Typography className="show-tariffs">
        Показать тарифы для бизнеса
      </Typography>
    </button>
  </Container>
);
