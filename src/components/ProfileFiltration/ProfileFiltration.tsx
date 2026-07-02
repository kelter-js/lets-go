import { Typography } from "../common/Typography";
import { FilterSection } from "./components";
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

    <S.FiltersContainer>
      <Typography className="title">Подберите идеального попутчика</Typography>

      <FilterSection title="хобби" />
      <FilterSection title="музыка" />
      <FilterSection title="еда" />
      <FilterSection title="транспорт" />
      <FilterSection title="Левел" />
    </S.FiltersContainer>
  </S.Container>
);
