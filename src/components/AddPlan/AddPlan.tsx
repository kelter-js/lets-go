import {
  Content,
  Container,
  TitleContainer,
  FirstStepContainer,
  OrnamentDot,
  OrnamentContainer,
  StepTitle,
  FieldsContainer,
  FieldSet,
  FieldTitle,
  FieldInput,
  FieldValueContainer,
  Checkbox,
  CheckboxContainer,
  CheckboxWrapper,
  ControlsContainer,
  AddCountryButton,
  CountriesListContainer,
} from "./AddPlan.styled";
import { Typography } from "../common/Typography";
import { COUNTRIES, ORNAMENT } from "./constants";
import { useFormContext, Controller } from "react-hook-form";
import type { FormValues } from "../../modules/Form/Form";
import { Calendar } from "./components/Calendar";
import { Button } from "../common/Button";
import { CountrySelector } from "./components/CountrySelector";
import { v4 } from "uuid";
import { useState } from "react";

export const AddPlan = () => {
  const [selectedField, setSelectedField] = useState<null | string>(null);
  // передаем в дочерний элемент selectedFIeld - сравниваем с текущим айди - если текущий айди равен выбранному - значит там отображаем модалку выбора страны
  const { setValue, control, getValues, watch } = useFormContext<FormValues>();

  const countriesListWatcher = watch("countriesToVisitList") || [];

  const addNewCountryToVisit = () => {
    setValue("countriesToVisitList", [
      ...countriesListWatcher,
      { countryName: null, id: v4() },
    ]);
  };

  const handleDeleteCountryFromList = (id: string) => {
    setValue("countriesToVisitList", [
      ...countriesListWatcher.filter((item) => item.id !== id),
    ]);
  };

  return (
    <Container>
      <Content>
        <TitleContainer>
          <Typography className="title">Добавить план:</Typography>

          <OrnamentContainer>
            {ORNAMENT.map((_, index) => (
              <OrnamentDot key={index} selected={index === 0} />
            ))}
          </OrnamentContainer>
        </TitleContainer>

        <FirstStepContainer>
          <StepTitle>
            <Typography className="step-title">Шаг 1.</Typography>
            <Typography className="step-title">Даты пребывания</Typography>
          </StepTitle>

          <Typography className="description">
            Укажите предпочтительное количество попутчиков, которых вы хотели бы
            позвать в поездку, и ее предполагаемую длительность.
          </Typography>

          <FieldsContainer>
            <FieldSet>
              <FieldTitle>
                <Typography className="field-title">ищу попутчиков:</Typography>
                <Typography className="field-entity">чел.</Typography>
              </FieldTitle>
              <Controller
                control={control}
                name="followers"
                render={({ field: { value: fieldValue, ...field } }) => (
                  <FieldValueContainer>
                    <button
                      onClick={() => {
                        field.onChange(getValues("followers") - 1);
                      }}
                      className="decr"
                    >
                      —
                    </button>
                    <FieldInput type="number" {...field} value={fieldValue} />
                    <button
                      className="inc"
                      onClick={() => {
                        field.onChange(getValues("followers") + 1);
                      }}
                    >
                      +
                    </button>
                  </FieldValueContainer>
                )}
              />
            </FieldSet>
            <FieldSet>
              <FieldTitle>
                <Typography className="field-title">длительность:</Typography>
                <Typography className="field-entity">дн.</Typography>
              </FieldTitle>
              <Controller
                control={control}
                name="duration"
                render={({ field: { value: fieldValue, ...field } }) => (
                  <FieldValueContainer>
                    <button
                      onClick={() => {
                        field.onChange(getValues("duration") - 1);
                      }}
                      className="decr"
                    >
                      —
                    </button>
                    <FieldInput type="number" {...field} value={fieldValue} />
                    <button
                      className="inc"
                      onClick={() => {
                        field.onChange(getValues("duration") + 1);
                      }}
                    >
                      +
                    </button>
                  </FieldValueContainer>
                )}
              />
            </FieldSet>

            <CheckboxContainer>
              <Controller
                control={control}
                name="childrensAllowed"
                render={({ field: { value: fieldValue, ...field } }) => (
                  <CheckboxWrapper selected={fieldValue}>
                    <Checkbox
                      {...field}
                      type="checkbox"
                      id="childrensAllowed"
                    />
                  </CheckboxWrapper>
                )}
              />

              <label htmlFor="childrensAllowed">
                <Typography className="title">Можно с детьми</Typography>
              </label>
            </CheckboxContainer>
          </FieldsContainer>

          <Calendar />

          <Button className="submit-btn">Следующий шаг</Button>
        </FirstStepContainer>

        <FirstStepContainer>
          <StepTitle>
            <Typography className="step-title">Шаг 2.</Typography>
            <Typography className="step-title">Маршрут</Typography>
          </StepTitle>

          <Typography className="description">
            Укажите страны, которые вы хотели бы посетить. Это может быть одна
            или сразу несколько.
          </Typography>

          <CountriesListContainer>
            {countriesListWatcher.map((item) => (
              <CountrySelector
                country={item}
                onSelectCountry={() => setSelectedField(item.id)}
                onApplyCountry={(newCountry: COUNTRIES) => {
                  setValue(
                    "countriesToVisitList",
                    countriesListWatcher.map((country) => {
                      if (country.id === selectedField) {
                        return { ...country, countryName: newCountry };
                      }
                      return country;
                    }),
                  );

                  setSelectedField(null);
                }}
                selectedCountryId={selectedField}
                onClear={() => setSelectedField(null)}
                onDelete={() => handleDeleteCountryFromList(item.id)}
                key={item.id}
              />
            ))}

            <AddCountryButton onClick={addNewCountryToVisit}>
              Добавить страну
            </AddCountryButton>
          </CountriesListContainer>

          <ControlsContainer>
            <Button className="submit-btn">Следующий шаг</Button>
            <button className="route-move-back-btn">на шаг назад</button>
          </ControlsContainer>
        </FirstStepContainer>
      </Content>
    </Container>
  );
};
