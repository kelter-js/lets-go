import {
  Container,
  ProfileData,
  TarificationTermsContainer,
} from "./Tarification.styled";
import { Icon } from "../Icon";
import { Typography } from "../common/Typography";
import { TarificationTerm } from "./components/TarificationTerm/TarificationTerm";
import { TARIFFICATION_TERMS_LIST } from "./constants";
import { useGetResolution } from "../../hooks/useGetResolutions";

export const Tarification = () => {
  const { mobile, tablet, desktop } = useGetResolution();

  return (
    <Container>
      <ProfileData>
        <Typography className="profile-data">Добавьте свой профиль</Typography>
        {mobile && <Icon iconName="/icons/rates.svg" className="rates" />}
      </ProfileData>

      <TarificationTermsContainer>
        {TARIFFICATION_TERMS_LIST.map((tariffication, index, self) => (
          <TarificationTerm
            {...tariffication}
            index={index + 1}
            isLast={self.length - 1 === index}
          />
        ))}

        {tablet && <Icon iconName="/icons/rates.svg" className="rates" />}
      </TarificationTermsContainer>

      {desktop && <Icon iconName="/icons/rates.svg" className="rates" />}

      <button className="show-tariffs-btn">
        {!mobile && (
          <Icon iconName="/icons/busines_rates.svg" className="busines-rates" />
        )}

        <Typography className="show-tariffs">
          Показать тарифы для бизнеса
        </Typography>
      </button>
    </Container>
  );
};
