import {
  Container,
  ModalContainer,
  ProfileData,
  ServiceItem,
  ServiceListContainer,
  TarificationTermsContainer,
} from "./Tarification.styled";
import { Icon } from "../Icon";
import { Typography } from "../common/Typography";
import { TarificationTerm } from "./components/TarificationTerm/TarificationTerm";
import { SERVICES, TARIFFICATION_TERMS_LIST } from "./constants";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { useState } from "react";

export const Tarification = () => {
  const { mobile, tablet, desktop } = useGetResolution();
  const [isModalOpen, setModalOpen] = useState(false);

  const toggleModal = () => {
    if (desktop) {
      setModalOpen((state) => !state);
    }
  };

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

        <Typography className="show-tariffs" onClick={toggleModal}>
          Показать тарифы для бизнеса
        </Typography>
      </button>

      {isModalOpen && (
        <ModalContainer>
          <Typography className="modal-title">Бизнес-тарифы</Typography>
          <ServiceListContainer>
            {SERVICES.map(({ title, price }, index, self) => (
              <ServiceItem key={index} isLast={self.length - 1 === index}>
                <Typography className="modal-point-description">
                  {title}
                </Typography>
                <Typography className="modal-point-description">
                  {price}
                </Typography>
              </ServiceItem>
            ))}
          </ServiceListContainer>

          <button className="close-modal-btn" onClick={toggleModal}>
            <Typography>Закрыть окно</Typography>
          </button>
        </ModalContainer>
      )}
    </Container>
  );
};
