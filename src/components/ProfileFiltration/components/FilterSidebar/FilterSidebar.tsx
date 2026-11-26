import { Controller } from "react-hook-form";

import type {
  Food,
  Hobby,
  Music,
} from "../../../../modules/Catalog/constants";
import { Typography } from "../../../common/Typography";
import { FilterSection } from "../FilterSection";
import { Checkbox } from "../../../common/Checkbox";
import { Icon } from "../../../Icon";
import { SliderControls } from "../SliderControls";

import { useFilterForm } from "./useFilterForm";

import * as S from "../../ProfileFiltration.styled";

export const FilterSidebar = () => {
  const {
    tablet,
    desktop,
    control,
    hobbiesList,
    musicList,
    foodList,
    transportList,
    transportMap,
    hobbiesWatcher,
    musicWatcher,
    foodWatcher,
    hobbySource,
    musicSource,
    foodSource,
    handleHobbyChange,
    handleMusicChange,
    handleFoodChange,
    handleTransportToggle,
    getLevelChangeHandler,
  } = useFilterForm();

  return (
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
            const typedItem = item as keyof typeof hobbySource;

            return (
              <Checkbox
                title={hobbySource[typedItem]}
                name="hobbies"
                key={`${item}-${index}`}
                isChecked={hobbiesWatcher?.includes(item as Hobby)}
                onChange={(e) => handleHobbyChange(item, e)}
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
            const typedItem = item as keyof typeof musicSource;

            return (
              <Checkbox
                title={musicSource[typedItem]}
                name="music"
                key={`${item}-${index}`}
                isChecked={musicWatcher?.includes(item as Music)}
                onChange={(e) => handleMusicChange(item, e)}
              />
            );
          })}
        </S.CheckboxContainer>
      </FilterSection>

      <FilterSection title={tablet ? "еда:" : "еда"} titleClassName="food">
        <S.CheckboxContainer>
          {foodList.map((item, index) => {
            const typedItem = item as keyof typeof foodSource;

            return (
              <Checkbox
                title={foodSource[typedItem]}
                name="food"
                key={`${item}-${index}`}
                isChecked={foodWatcher?.includes(item as Food)}
                onChange={(e) => handleFoodChange(item, e)}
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
                    onClick={() => handleTransportToggle(type)}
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
                  onChange={getLevelChangeHandler(field.onChange)}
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
                  onChange={getLevelChangeHandler(field.onChange)}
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
  );
};
