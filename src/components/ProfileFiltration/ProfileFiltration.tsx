import { Typography } from "../common/Typography";
import { FilterSidebar } from "./components/FilterSidebar";
import { CardsList } from "./components/CardsList";
import { Pagination } from "./components/Pagination";
import { usePagination } from "./components/Pagination/usePagination";
import { PickCountryList } from "../AddPlan/components/PickCountryList";
import { REGIONS_TRANSLATED } from "../AddPlan/constants";

import { useCountryPicker } from "./useCountryPicker";

import * as S from "./ProfileFiltration.styled";

export const ProfileFiltration = () => {
  const {
    mobile,
    desktop,
    isCountryPickerOpen,
    regionsList,
    handleToggleList,
    handleNavigateToMain,
  } = useCountryPicker();
  const { page, setPage, handlePrevPage, handleNextPage } = usePagination();

  const showMoreButton = (
    <S.ShowMoreButton isCountryPickerOpen={isCountryPickerOpen} />
  );

  return (
    <S.Container>
      <S.PatternContainer>
        <S.ProfilePattern>
          <Typography className="header-text" variant="h2">
            Попутчики
          </Typography>

          {!mobile && (
            <S.MoveBackContainer onClick={handleNavigateToMain}>
              <Typography className="move-back-text">на главную</Typography>
              <S.MoveBackArrow />
            </S.MoveBackContainer>
          )}
        </S.ProfilePattern>
      </S.PatternContainer>

      <S.FiltrationContainer
        isCountryPickerOpen={isCountryPickerOpen}
        onClick={handleToggleList}
      >
        {mobile && <S.FiltrationIcon />}

        {!mobile && (
          <S.RegionsContainer isCountryPickerOpen={isCountryPickerOpen}>
            {desktop && (
              <Typography className="filter-title-name">
                Фильтрация по странам:
              </Typography>
            )}
            {regionsList.map((item, index) => (
              <S.RegionName isSelected={index === 0} key={item}>
                {REGIONS_TRANSLATED[item as keyof typeof REGIONS_TRANSLATED]}
              </S.RegionName>
            ))}
          </S.RegionsContainer>
        )}

        <S.ShowMoreContainer>
          <Typography className="title">
            {mobile
              ? "Фильтрация по странам:"
              : isCountryPickerOpen
                ? "Свернуть"
                : "Показать всё"}
          </Typography>

          {showMoreButton}
        </S.ShowMoreContainer>

        {mobile && showMoreButton}

        {isCountryPickerOpen && (
          <S.CountryPickerContainer onClick={(e) => e.stopPropagation()}>
            <PickCountryList withList onApplyCountry={handleToggleList} />

            <S.CloseButton onClick={handleToggleList}>
              <div>
                <S.CloseElement />
                <Typography className="collapse-filter-label">Свернуть</Typography>
              </div>
            </S.CloseButton>
          </S.CountryPickerContainer>
        )}
      </S.FiltrationContainer>

      <S.MainContentContainer>
        <FilterSidebar />

        <CardsList page={page} />
      </S.MainContentContainer>

      <S.ShowMoreCardsButton>Показать еще</S.ShowMoreCardsButton>

      <Pagination
        mobile={mobile}
        page={page}
        setPage={setPage}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
      />
    </S.Container>
  );
};
