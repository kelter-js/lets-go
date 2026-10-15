import { Controller, useFormContext } from "react-hook-form";
import { Typography } from "../common/Typography";
import { FilterSection } from "./components/FilterSection";

import {
  HobbyTranslated,
  type FormValues,
  Hobby,
  Music,
  MusicTranslated,
  FoodTranslated,
  Food,
  Transport,
  HobbyTablet,
  FoodTablet,
  HobbyTabletTranslated,
  FoodTabletTranslated,
} from "../../modules/Catalog/Catalog";
import { Checkbox } from "../common/Checkbox";
import * as S from "./ProfileFiltration.styled";
import {
  FOLLOWERS_LIST,
  FOLLOWERS_LIST_DESKTOP,
  FOLLOWERS_LIST_TABLET,
  TABLET_PAGINATION_DATA,
} from "./constants";
import { Icon } from "../Icon";
import { useMemo, useState } from "react";
import type { TransportTypes } from "../FollowerCard/types";

import { SliderControls } from "./components/SliderControls";
import { PickCountryList } from "../AddPlan/components/PickCountryList";
import { FollowerCard } from "./components/FollowerCard";
import { useNavigate } from "react-router-dom";
import { useGetResolution } from "../../hooks/useGetResolutions";
import { REGIONS, REGIONS_TRANSLATED } from "../AddPlan/constants";

export const ProfileFiltration = () => {
  const [page, setPage] = useState(1);
  const { watch, setValue, getValues, control } = useFormContext<FormValues>();

  const [isCountryPickerOpen, setCountryPickerOpen] = useState(false);

  const hobbiesWatcher = watch("hobbies") || [];
  const musicWatcher = watch("music") || [];
  const foodWatcher = watch("food") || [];
  const transportWatcher = watch("transport") || [];

  const { mobile, tablet, desktop } = useGetResolution();

  const followersList = useMemo(() => {
    if (mobile) {
      return FOLLOWERS_LIST;
    }

    if (tablet) {
      return FOLLOWERS_LIST_TABLET;
    }

    return FOLLOWERS_LIST_DESKTOP;
  }, [mobile, tablet, desktop]);

  console.log("page", page);

  const hobbiesList = Object.keys(tablet ? HobbyTablet : Hobby);
  const musicList = Object.keys(Music);
  const foodList = Object.keys(tablet ? FoodTablet : Food);
  const transportList = Object.keys(Transport);

  const transportMap = useMemo(() => {
    return transportList.reduce<TransportTypes>((acc, item) => {
      acc[item as Transport] = transportWatcher.includes(item as Transport);

      return acc;
    }, {} as TransportTypes);
  }, [transportWatcher]);

  const handleToggleList = () => setCountryPickerOpen((state) => !state);

  const navigate = useNavigate();
  const handleNavigateToMain = () => navigate("/");

  const regionsList = useMemo(() => {
    if (!mobile) {
      return Object.keys(REGIONS);
    }

    return [];
  }, [mobile]);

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

          <S.ShowMoreButton isCountryPickerOpen={isCountryPickerOpen} />
        </S.ShowMoreContainer>

        {mobile && (
          <S.ShowMoreButton isCountryPickerOpen={isCountryPickerOpen} />
        )}

        {isCountryPickerOpen && (
          <S.CountryPickerContainer onClick={(e) => e.stopPropagation()}>
            <PickCountryList withList onApplyCountry={handleToggleList} />

            <S.CloseButton onClick={handleToggleList}>
              <div>
                <S.CloseElement />
                <Typography className="close-btn-title">Свернуть</Typography>
              </div>
            </S.CloseButton>
          </S.CountryPickerContainer>
        )}
      </S.FiltrationContainer>

      <S.MainContentContainer>
        <S.FiltersContainer>
          <Typography className="title">
            Подберите идеального попутчика
          </Typography>

          {tablet && <S.Divider className="title-divider" />}

          <FilterSection
            title={tablet ? "хобби:" : "хобби"}
            titleClassName="hobby"
          >
            <S.CheckboxContainer>
              {hobbiesList.map((item, index) => {
                const source = tablet ? HobbyTabletTranslated : HobbyTranslated;
                const typedItem = item as keyof typeof source;

                return (
                  <Checkbox
                    title={source[typedItem]}
                    name=""
                    key={`${item}-${index}`}
                    isChecked={hobbiesWatcher?.includes(item as Hobby)}
                    onChange={(e) => {
                      if (e) {
                        setValue("hobbies", [...hobbiesWatcher, item as Hobby]);
                      } else {
                        setValue(
                          "hobbies",
                          hobbiesWatcher.filter((subItem) => subItem !== item),
                        );
                      }
                    }}
                  />
                );
              })}
            </S.CheckboxContainer>
          </FilterSection>

          <FilterSection
            isInitiallyOpen={desktop}
            title={tablet ? "музыка:" : "музыка"}
            titleClassName="music"
          >
            <S.CheckboxContainer>
              {musicList.map((item, index) => {
                const typedItem = item as keyof typeof MusicTranslated;

                return (
                  <Checkbox
                    title={MusicTranslated[typedItem]}
                    name=""
                    key={`${item}-${index}`}
                    isChecked={musicWatcher?.includes(item as Music)}
                    onChange={(e) => {
                      if (e) {
                        setValue("music", [...musicWatcher, item as Music]);
                      } else {
                        setValue(
                          "music",
                          musicWatcher.filter((subItem) => subItem !== item),
                        );
                      }
                    }}
                  />
                );
              })}
            </S.CheckboxContainer>
          </FilterSection>

          <FilterSection title={tablet ? "еда:" : "еда"} titleClassName="food">
            <S.CheckboxContainer>
              {foodList.map((item, index) => {
                const source = tablet ? FoodTabletTranslated : FoodTranslated;
                const typedItem = item as keyof typeof source;

                return (
                  <Checkbox
                    title={source[typedItem]}
                    name=""
                    key={`${item}-${index}`}
                    isChecked={foodWatcher?.includes(item as Food)}
                    onChange={(e) => {
                      if (e) {
                        setValue("food", [...foodWatcher, item as Food]);
                      } else {
                        setValue(
                          "food",
                          foodWatcher.filter((subItem) => subItem !== item),
                        );
                      }
                    }}
                  />
                );
              })}
            </S.CheckboxContainer>
          </FilterSection>

          <FilterSection
            title={tablet ? "транспорт:" : "транспорт"}
            titleClassName="transport"
            containerClassName="transport-container"
            isInitiallyOpen={desktop}
          >
            <S.CheckboxContainer>
              <S.EntityContainer>
                <S.EntityList>
                  <S.TransportContainer transportTypes={transportMap}>
                    {transportList.map((type) => (
                      <S.TransportType
                        key={type}
                        onClick={() => {
                          console.log("type", type);
                          if (transportWatcher.includes(type as Transport)) {
                            setValue(
                              "transport",
                              transportWatcher.filter(
                                (subItem) => subItem !== type,
                              ),
                            );
                          } else {
                            setValue("transport", [
                              ...transportWatcher,
                              type as Transport,
                            ]);
                          }
                        }}
                      >
                        <Icon
                          iconName={`/icons/${type.toLowerCase()}.svg`}
                          className={type}
                        />
                      </S.TransportType>
                    ))}
                  </S.TransportContainer>
                </S.EntityList>
              </S.EntityContainer>
            </S.CheckboxContainer>
          </FilterSection>

          <FilterSection
            title={tablet ? "Левел:" : "Левел"}
            titleClassName="level"
            containerClassName="level-container"
            isInitiallyOpen={desktop}
          >
            <S.RangeContainer>
              <S.RangeInputContainer>
                <Controller
                  rules={{ min: 0, max: 100, maxLength: 3 }}
                  control={control}
                  name="level.min"
                  render={({ field: { value: fieldValue, ...field } }) => (
                    <S.FieldInput
                      type="text"
                      {...field}
                      value={fieldValue}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        console.log("e.target.value", e.target.value);
                        console.log(
                          "e.target.value",
                          String(e.target.value).length > 3,
                        );

                        if (e.target.value === "") {
                          field.onChange("");
                          return;
                        }
                        if (!isNaN(val) && val >= 0 && val <= 100) {
                          field.onChange(val);
                        }
                      }}
                    />
                  )}
                />
                <Controller
                  rules={{ min: 0, max: 100, maxLength: 3 }}
                  control={control}
                  name="level.max"
                  render={({ field: { value: fieldValue, ...field } }) => (
                    <S.FieldInput
                      type="text"
                      {...field}
                      value={fieldValue}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);

                        if (e.target.value === "") {
                          field.onChange("");
                          return;
                        }
                        if (!isNaN(val) && val >= 0 && val <= 100) {
                          field.onChange(val);
                        }
                      }}
                    />
                  )}
                />

                <S.RangeInputOrnament />
              </S.RangeInputContainer>

              <SliderControls />
            </S.RangeContainer>
          </FilterSection>

          {tablet && <S.Divider className="submit-divider" />}

          <button className="submit-filter">Показать</button>
        </S.FiltersContainer>

        <S.FollowerContainer>
          {followersList.map((item) => (
            <FollowerCard key={item.id} {...item} />
          ))}
        </S.FollowerContainer>
      </S.MainContentContainer>

      <S.ShowMoreCardsButton>Показать еще</S.ShowMoreCardsButton>

      <S.ControlsContainer>
        {!mobile && (
          <S.PaginationContainer>
            {TABLET_PAGINATION_DATA.map((item) => (
              <S.PaginationItem
                isSelected={item === page}
                key={item}
                onClick={() => setPage(item)}
              >
                {item}
              </S.PaginationItem>
            ))}
          </S.PaginationContainer>
        )}

        {!mobile && (
          <S.PaginationControlsContainer>
            <button
              className="control"
              onClick={() =>
                setPage((state) =>
                  state === 1 ? TABLET_PAGINATION_DATA.length : state - 1,
                )
              }
            ></button>
            <button
              className="control control-right"
              onClick={() =>
                setPage((state) =>
                  state === TABLET_PAGINATION_DATA.length ? 1 : state + 1,
                )
              }
            ></button>
          </S.PaginationControlsContainer>
        )}

        {mobile && (
          <>
            <button className="control"></button>
            <button className="control control-right"></button>
          </>
        )}
      </S.ControlsContainer>
    </S.Container>
  );
};
