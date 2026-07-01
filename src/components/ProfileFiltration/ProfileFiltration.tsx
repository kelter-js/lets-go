import { Typography } from "../common/Typography";
import * as S from "./ProfileFiltration.styled";

export const ProfileFiltration = () => (
  <S.Container>
    <S.PatternContainer>
      <S.ProfilePattern>
        <Typography className="header-text" variant="h2">
          Попутчики
        </Typography>
      </S.ProfilePattern>
    </S.PatternContainer>

    <S.FiltrationContainer>
      <S.FiltrationIcon />
      <Typography className="title">Фильтрация по странам:</Typography>
      <S.ShowMoreButton />
    </S.FiltrationContainer>
  </S.Container>
);
