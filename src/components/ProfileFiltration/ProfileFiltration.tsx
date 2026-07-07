import { Controller, useFormContext } from "react-hook-form";
import { Typography } from "../common/Typography";
import { FilterSection } from "./components";

import {
  HobbyTranslated,
  type FormValues,
  Hobby,
  Music,
  MusicTranslated,
  FoodTranslated,
  Food,
  Transport,
} from "../../modules/Catalog/Catalog";
import { Checkbox } from "../common/Checkbox";
import * as S from "./ProfileFiltration.styled";
import { TRANSPORT_TYPES } from "./constants";
import { Icon } from "../Icon";
import { useMemo } from "react";
import type { TransportTypes } from "../FollowerCard/types";
import { TextField } from "../common/TextField";
import { FieldInput } from "../AddPlan/AddPlan.styled";
import { SliderControls } from "./components/SliderControls";

export const ProfileFiltration = () => {
  const { watch, setValue, getValues, control } = useFormContext<FormValues>();

  const hobbiesWatcher = watch("hobbies") || [];
  const musicWatcher = watch("music") || [];
  const foodWatcher = watch("food") || [];
  const transportWatcher = watch("transport") || [];

  const hobbiesList = Object.keys(Hobby);
  const musicList = Object.keys(Music);
  const foodList = Object.keys(Food);
  const transportList = Object.keys(Transport);

  const transportMap = useMemo(() => {
    return transportList.reduce<TransportTypes>((acc, item) => {
      acc[item as Transport] = transportWatcher.includes(item as Transport);

      return acc;
    }, {} as TransportTypes);
  }, [transportWatcher]);

  console.log("getValues", getValues());
  console.log("transportList", transportList);
  console.log("transportMap", transportMap);

  return (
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
        <Typography className="title">
          Подберите идеального попутчика
        </Typography>

        <FilterSection title="хобби">
          <S.CheckboxContainer>
            {hobbiesList.map((item, index) => {
              const typedItem = item as keyof typeof HobbyTranslated;

              return (
                <Checkbox
                  title={HobbyTranslated[typedItem]}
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

        <FilterSection title="музыка">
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

        <FilterSection title="еда">
          <S.CheckboxContainer>
            {foodList.map((item, index) => {
              const typedItem = item as keyof typeof FoodTranslated;

              return (
                <Checkbox
                  title={FoodTranslated[typedItem]}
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

        <FilterSection title="транспорт">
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

        <FilterSection title="Левел">
          <S.CheckboxContainer>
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
          </S.CheckboxContainer>
        </FilterSection>
      </S.FiltersContainer>
    </S.Container>
  );
};
