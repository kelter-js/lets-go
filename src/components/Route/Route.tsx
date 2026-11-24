import { Typography } from "../common/Typography";
import { Icon } from "../Icon";

import { useGetResolution } from "../../hooks/useGetResolutions";

import * as S from "./Route.styled";

export const Route = () => {
  const { mobile } = useGetResolution();

  return (
    <S.Container>
      {/* FIXME: выдели в отдельный common компонент и переиспользуй минимум на текущий момент в 3-х местах */}
      <S.ContactItem>
        <S.IconContainer>
          <Icon iconName="/icons/marker.svg" />
        </S.IconContainer>

        <Typography className="route-info">
          ул. Большая
          {mobile && <br />} Конюшенная, 19/8
        </Typography>
      </S.ContactItem>

      <S.ButtonExpand className="route-continue-btn">
        Проложить маршрут
      </S.ButtonExpand>
    </S.Container>
  );
};
