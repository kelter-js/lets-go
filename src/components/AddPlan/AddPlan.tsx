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
  CountriesActivitiesContainer,
  Divider,
  SecondStepContainer,
  ThirdStepContainer,
  DesktopTitleContainer,
  DesktopTitleData,
  BulletsContainer,
  BulletPoint,
  GuestsAmountContainer,
} from "./AddPlan.styled";
import { Typography } from "../common/Typography";
import {
  COUNTRIES,
  FIRST_STEP_DESKTOP_FEATURES,
  ORNAMENT,
  STEP_NAMES,
} from "./constants";
import { useFormContext, Controller } from "react-hook-form";
import type { FormValues } from "../../modules/Form/Form";
import { Calendar } from "./components/Calendar";
import { Button } from "../common/Button";
import { CountrySelector } from "./components/CountrySelector";
import { v4 } from "uuid";
import { useState, useRef, useMemo } from "react";
import { PlanArea } from "./components/PlanArea";
import { useGetResolution } from "../../hooks/useGetResolutions";

export const AddPlan = () => {
  const [selectedField, setSelectedField] = useState<null | string>(null);
  const containerElem = useRef<null | HTMLDivElement>(null);
  // передаем в дочерний элемент selectedFIeld - сравниваем с текущим айди - если текущий айди равен выбранному - значит там отображаем модалку выбора страны
  const { setValue, control, getValues, watch } = useFormContext<FormValues>();

  const firstStepElementRef = useRef<HTMLDivElement | null>(null);
  const secondStepElementRef = useRef<HTMLDivElement | null>(null);
  const thirdStepElementRef = useRef<HTMLDivElement | null>(null);

  const { mobile, tablet, desktop } = useGetResolution();

  const handleMoveToSecondStep = () => {
    if (secondStepElementRef.current) {
      secondStepElementRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMoveToFirstStep = () => {
    if (firstStepElementRef.current) {
      firstStepElementRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMoveToThirdStep = () => {
    if (thirdStepElementRef.current) {
      thirdStepElementRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const countriesToVisitList = watch("countriesToVisitList");
  const countriesListWatcher = useMemo(
    () => countriesToVisitList ?? [],
    [countriesToVisitList],
  );

  const containerHeight = useMemo(() => {
    void countriesToVisitList;
    return containerElem?.current?.getBoundingClientRect().height ?? 0;
  }, [countriesToVisitList]);

  const assignedCountries = useMemo(
    () =>
      countriesListWatcher.filter(({ countryName }) => Boolean(countryName)),
    [countriesListWatcher],
  );

  const addNewCountryToVisit = () => {
    if (containerElem.current && tablet) {
      containerElem.current.style.height = `${containerHeight + 87}px`;
    }

    setValue("countriesToVisitList", [
      ...countriesListWatcher,
      { countryName: null, id: v4(), text: "" },
    ]);
  };

  const handleDeleteCountryFromList = (
    id: string,
    countryData: COUNTRIES | null,
  ) => {
    if (containerElem.current) {
      containerElem.current.style.height = `${containerHeight - (countryData ? 330 : 87)}px`;
    }

    setValue("countriesToVisitList", [
      ...countriesListWatcher.filter((item) => item.id !== id),
    ]);
  };

  const renderFirstStepTitle = () => {
    const content = (
      <>
        <StepTitle>
          <Typography className="step-title">Шаг 1.</Typography>
          <Typography className="step-title">Даты пребывания</Typography>
        </StepTitle>

        <Typography className="description">
          Укажите предпочтительное количество попутчиков, которых
          {desktop && <br />} вы хотели бы позвать в поездку, и ее
          предполагаемую длительность.
        </Typography>
      </>
    );

    if (desktop) {
      return (
        <DesktopTitleContainer>
          <DesktopTitleData>{content}</DesktopTitleData>

          <BulletsContainer>
            {FIRST_STEP_DESKTOP_FEATURES.map((item, index) => (
              <BulletPoint key={index} isActive={item === STEP_NAMES.FISRT}>
                <Typography>{item}</Typography>
              </BulletPoint>
            ))}
          </BulletsContainer>
        </DesktopTitleContainer>
      );
    }

    return content;
  };

  const renderSecondStepTitle = () => {
    const content = (
      <>
        <StepTitle>
          <Typography className="step-title">Шаг 2.</Typography>
          <Typography className="step-title">Маршрут</Typography>
        </StepTitle>

        <Typography className="description">
          Укажите страны, которые вы хотели бы посетить.{desktop && <br />}
          Это может быть одна или сразу несколько.
        </Typography>
      </>
    );

    if (desktop) {
      return (
        <DesktopTitleContainer>
          <DesktopTitleData>{content}</DesktopTitleData>

          <BulletsContainer>
            {FIRST_STEP_DESKTOP_FEATURES.map((item, index) => (
              <BulletPoint key={index} isActive={item === STEP_NAMES.SECOND}>
                <Typography>{item}</Typography>
              </BulletPoint>
            ))}
          </BulletsContainer>
        </DesktopTitleContainer>
      );
    }

    return content;
  };

  const renderThirdStepTitle = () => {
    const content = (
      <>
        <StepTitle>
          <Typography className="step-title">Шаг 3.</Typography>
          <Typography className="step-title">Развлечения</Typography>
        </StepTitle>

        <Typography className="description">
          Наконец, расскажите о своих планах времяпровождения.{" "}
          {!mobile && <br />}Можно писать в свободной форме и ставить тэги.
        </Typography>
      </>
    );

    if (desktop) {
      return (
        <DesktopTitleContainer>
          <DesktopTitleData>{content}</DesktopTitleData>

          <BulletsContainer>
            {FIRST_STEP_DESKTOP_FEATURES.map((item, index) => (
              <BulletPoint key={index} isActive={item === STEP_NAMES.THIRD}>
                <Typography>{item}</Typography>
              </BulletPoint>
            ))}
          </BulletsContainer>
        </DesktopTitleContainer>
      );
    }

    return content;
  };

  return (
    <Container ref={containerElem}>
      <Content>
        <TitleContainer>
          <Typography className="title">Добавить план:</Typography>

          {!desktop && (
            <OrnamentContainer>
              {ORNAMENT.map((_, index) => (
                <OrnamentDot key={index} selected={index === 0} />
              ))}
            </OrnamentContainer>
          )}
        </TitleContainer>

        <FirstStepContainer ref={firstStepElementRef}>
          {renderFirstStepTitle()}

          {!mobile && <Divider marginBottom={tablet ? "26px" : "30px"} />}

          <FieldsContainer>
            {!desktop && (
              <>
                <FieldSet>
                  <FieldTitle>
                    <Typography className="field-title">
                      ищу попутчиков:
                    </Typography>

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
                        <FieldInput
                          type="number"
                          {...field}
                          value={fieldValue}
                        />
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

                {!mobile && (
                  <div>
                    <CheckboxContainer>
                      <Controller
                        control={control}
                        name="childrensAllowed"
                        render={({
                          field: { value: fieldValue, ...field },
                        }) => (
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
                        <Typography className="title">
                          Можно с детьми
                        </Typography>
                      </label>
                    </CheckboxContainer>
                    <Divider />
                  </div>
                )}
              </>
            )}

            {desktop && (
              <GuestsAmountContainer>
                <FieldSet>
                  <Typography className="field-title">
                    ищу попутчиков:
                  </Typography>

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
                        <FieldInput
                          type="number"
                          {...field}
                          value={fieldValue}
                        />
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

                  <Typography className="field-entity">чел.</Typography>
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
              </GuestsAmountContainer>
            )}

            {!desktop && (
              <>
                <FieldSet>
                  <FieldTitle>
                    <Typography className="field-title">
                      длительность:
                    </Typography>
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
                        <FieldInput
                          type="number"
                          {...field}
                          value={fieldValue}
                        />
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

                {mobile && (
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
                )}
              </>
            )}

            {desktop && (
              <>
                <FieldSet>
                  <Typography className="field-title">длительность:</Typography>

                  <Controller
                    control={control}
                    name="duration"
                    render={({ field: { value: fieldValue, ...field } }) => (
                      <FieldValueContainer>
                        <button
                          onClick={() => {
                            const value = getValues("duration");

                            if (value === 2) {
                              return;
                            }

                            field.onChange(Number(value) - 1);
                          }}
                          className="decr"
                        >
                          —
                        </button>
                        <FieldInput
                          type="number"
                          {...field}
                          value={fieldValue}
                        />
                        <button
                          className="inc"
                          onClick={() => {
                            field.onChange(Number(getValues("duration")) + 1);
                          }}
                        >
                          +
                        </button>
                      </FieldValueContainer>
                    )}
                  />

                  <Typography className="field-entity">дн.</Typography>
                </FieldSet>
              </>
            )}
          </FieldsContainer>

          <Calendar />

          <Button className="submit-btn" onClick={handleMoveToSecondStep}>
            Следующий шаг
          </Button>
        </FirstStepContainer>

        <SecondStepContainer ref={secondStepElementRef}>
          {renderSecondStepTitle()}

          <Divider className="second-step-divider" />

          <CountriesListContainer>
            {countriesListWatcher.map((item) => (
              <CountrySelector
                country={item}
                onSelectCountry={() => {
                  if (selectedField === item.id) {
                    setSelectedField(null);
                  } else {
                    setSelectedField(item.id);
                  }
                }}
                onApplyCountry={(newCountry: COUNTRIES) => {
                  if (containerElem.current && tablet && !item.countryName) {
                    containerElem.current.style.height = `${containerHeight + 243}px`;
                  }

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
                onDelete={() =>
                  handleDeleteCountryFromList(item.id, item.countryName)
                }
                key={item.id}
              />
            ))}

            <AddCountryButton onClick={addNewCountryToVisit}>
              Добавить страну
            </AddCountryButton>
          </CountriesListContainer>

          <ControlsContainer>
            <Button className="submit-btn" onClick={handleMoveToThirdStep}>
              Следующий шаг
            </Button>
            <button
              className="route-move-back-btn"
              onClick={handleMoveToFirstStep}
            >
              На шаг назад
            </button>
          </ControlsContainer>
        </SecondStepContainer>

        <ThirdStepContainer ref={thirdStepElementRef}>
          {renderThirdStepTitle()}

          {!mobile && <Divider className="third-step-divider" />}

          <CountriesActivitiesContainer>
            {assignedCountries.map(({ countryName, id }, index, self) => (
              <PlanArea
                countryName={countryName!}
                key={id}
                index={index}
                isLastOne={index === self.length - 1}
              />
            ))}
          </CountriesActivitiesContainer>

          <ControlsContainer>
            <Button className="submit-btn" onClick={handleMoveToThirdStep}>
              Отправить
            </Button>
            <button
              className="route-move-back-btn"
              onClick={handleMoveToSecondStep}
            >
              на шаг назад
            </button>
          </ControlsContainer>
        </ThirdStepContainer>
      </Content>
    </Container>
  );
};
