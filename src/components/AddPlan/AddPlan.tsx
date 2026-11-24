import { useFormContext, Controller } from "react-hook-form";
import { v4 } from "uuid";
import { useState, useRef, useMemo } from "react";

import { Typography } from "../common/Typography";
import {
  COUNTRIES,
  FIRST_STEP_DESKTOP_FEATURES,
  ORNAMENT,
  STEP_NAMES,
} from "./constants";
import type { FormValues } from "../../modules/Form/Form";
import { Calendar } from "./components/Calendar";
import { Button } from "../common/Button";
import { CountrySelector } from "./components/CountrySelector";
import { PlanArea } from "./components/PlanArea";

import { useGetResolution } from "../../hooks/useGetResolutions";

import * as S from "./AddPlan.styled";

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
        <S.StepTitle>
          <Typography className="step-title">Шаг 1.</Typography>
          <Typography className="step-title">Даты пребывания</Typography>
        </S.StepTitle>

        <Typography className="description">
          Укажите предпочтительное количество попутчиков, которых
          {desktop && <br />} вы хотели бы позвать в поездку, и ее
          предполагаемую длительность.
        </Typography>
      </>
    );

    if (desktop) {
      return (
        <S.DesktopTitleContainer>
          <S.DesktopTitleData>{content}</S.DesktopTitleData>

          <S.BulletsContainer>
            {FIRST_STEP_DESKTOP_FEATURES.map((item, index) => (
              <S.BulletPoint key={index} isActive={item === STEP_NAMES.FISRT}>
                <Typography>{item}</Typography>
              </S.BulletPoint>
            ))}
          </S.BulletsContainer>
        </S.DesktopTitleContainer>
      );
    }

    return content;
  };

  const renderSecondStepTitle = () => {
    const content = (
      <>
        <S.StepTitle>
          <Typography className="step-title">Шаг 2.</Typography>
          <Typography className="step-title">Маршрут</Typography>
        </S.StepTitle>

        <Typography className="description">
          Укажите страны, которые вы хотели бы посетить.{desktop && <br />}
          Это может быть одна или сразу несколько.
        </Typography>
      </>
    );

    if (desktop) {
      return (
        <S.DesktopTitleContainer>
          <S.DesktopTitleData>{content}</S.DesktopTitleData>

          <S.BulletsContainer>
            {FIRST_STEP_DESKTOP_FEATURES.map((item, index) => (
              <S.BulletPoint key={index} isActive={item === STEP_NAMES.SECOND}>
                <Typography>{item}</Typography>
              </S.BulletPoint>
            ))}
          </S.BulletsContainer>
        </S.DesktopTitleContainer>
      );
    }

    return content;
  };

  const renderThirdStepTitle = () => {
    const content = (
      <>
        <S.StepTitle>
          <Typography className="step-title">Шаг 3.</Typography>
          <Typography className="step-title">Развлечения</Typography>
        </S.StepTitle>

        <Typography className="description">
          Наконец, расскажите о своих планах времяпровождения.{" "}
          {!mobile && <br />}Можно писать в свободной форме и ставить тэги.
        </Typography>
      </>
    );

    if (desktop) {
      return (
        <S.DesktopTitleContainer>
          <S.DesktopTitleData>{content}</S.DesktopTitleData>

          <S.BulletsContainer>
            {FIRST_STEP_DESKTOP_FEATURES.map((item, index) => (
              <S.BulletPoint key={index} isActive={item === STEP_NAMES.THIRD}>
                <Typography>{item}</Typography>
              </S.BulletPoint>
            ))}
          </S.BulletsContainer>
        </S.DesktopTitleContainer>
      );
    }

    return content;
  };

  return (
    <S.Container ref={containerElem}>
      <S.Content>
        <S.TitleContainer>
          <Typography className="title">Добавить план:</Typography>

          {!desktop && (
            <S.OrnamentContainer>
              {ORNAMENT.map((_, index) => (
                <S.OrnamentDot key={index} selected={index === 0} />
              ))}
            </S.OrnamentContainer>
          )}
        </S.TitleContainer>

        <S.FirstStepContainer ref={firstStepElementRef}>
          {renderFirstStepTitle()}

          {!mobile && <S.Divider marginBottom={tablet ? "26px" : "30px"} />}

          <S.FieldsContainer>
            {!desktop && (
              <>
                <S.FieldSet>
                  <S.FieldTitle>
                    <Typography className="field-title">
                      ищу попутчиков:
                    </Typography>

                    <Typography className="field-entity">чел.</Typography>
                  </S.FieldTitle>

                  <Controller
                    control={control}
                    name="followers"
                    render={({ field: { value: fieldValue, ...field } }) => (
                      <S.FieldValueContainer>
                        <button
                          onClick={() => {
                            field.onChange(getValues("followers") - 1);
                          }}
                          className="decr"
                        >
                          —
                        </button>
                        <S.FieldInput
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
                      </S.FieldValueContainer>
                    )}
                  />
                </S.FieldSet>

                {!mobile && (
                  <div>
                    <S.CheckboxContainer>
                      <Controller
                        control={control}
                        name="childrensAllowed"
                        render={({
                          field: { value: fieldValue, ...field },
                        }) => (
                          <S.CheckboxWrapper selected={fieldValue}>
                            <S.Checkbox
                              {...field}
                              type="checkbox"
                              id="childrensAllowed"
                            />
                          </S.CheckboxWrapper>
                        )}
                      />

                      <label htmlFor="childrensAllowed">
                        <Typography className="title">
                          Можно с детьми
                        </Typography>
                      </label>
                    </S.CheckboxContainer>
                    <S.Divider />
                  </div>
                )}
              </>
            )}

            {desktop && (
              <S.GuestsAmountContainer>
                <S.FieldSet>
                  <Typography className="field-title">
                    ищу попутчиков:
                  </Typography>

                  <Controller
                    control={control}
                    name="followers"
                    render={({ field: { value: fieldValue, ...field } }) => (
                      <S.FieldValueContainer>
                        <button
                          onClick={() => {
                            field.onChange(getValues("followers") - 1);
                          }}
                          className="decr"
                        >
                          —
                        </button>
                        <S.FieldInput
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
                      </S.FieldValueContainer>
                    )}
                  />

                  <Typography className="field-entity">чел.</Typography>
                </S.FieldSet>

                <S.CheckboxContainer>
                  <Controller
                    control={control}
                    name="childrensAllowed"
                    render={({ field: { value: fieldValue, ...field } }) => (
                      <S.CheckboxWrapper selected={fieldValue}>
                        <S.Checkbox
                          {...field}
                          type="checkbox"
                          id="childrensAllowed"
                        />
                      </S.CheckboxWrapper>
                    )}
                  />

                  <label htmlFor="childrensAllowed">
                    <Typography className="title">Можно с детьми</Typography>
                  </label>
                </S.CheckboxContainer>
              </S.GuestsAmountContainer>
            )}

            {!desktop && (
              <>
                <S.FieldSet>
                  <S.FieldTitle>
                    <Typography className="field-title">
                      длительность:
                    </Typography>
                    <Typography className="field-entity">дн.</Typography>
                  </S.FieldTitle>

                  <Controller
                    control={control}
                    name="duration"
                    render={({ field: { value: fieldValue, ...field } }) => (
                      <S.FieldValueContainer>
                        <button
                          onClick={() => {
                            field.onChange(getValues("duration") - 1);
                          }}
                          className="decr"
                        >
                          —
                        </button>
                        <S.FieldInput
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
                      </S.FieldValueContainer>
                    )}
                  />
                </S.FieldSet>

                {mobile && (
                  <S.CheckboxContainer>
                    <Controller
                      control={control}
                      name="childrensAllowed"
                      render={({ field: { value: fieldValue, ...field } }) => (
                        <S.CheckboxWrapper selected={fieldValue}>
                          <S.Checkbox
                            {...field}
                            type="checkbox"
                            id="childrensAllowed"
                          />
                        </S.CheckboxWrapper>
                      )}
                    />

                    <label htmlFor="childrensAllowed">
                      <Typography className="title">Можно с детьми</Typography>
                    </label>
                  </S.CheckboxContainer>
                )}
              </>
            )}

            {desktop && (
              <>
                <S.FieldSet>
                  <Typography className="field-title">длительность:</Typography>

                  <Controller
                    control={control}
                    name="duration"
                    render={({ field: { value: fieldValue, ...field } }) => (
                      <S.FieldValueContainer>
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
                        <S.FieldInput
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
                      </S.FieldValueContainer>
                    )}
                  />

                  <Typography className="field-entity">дн.</Typography>
                </S.FieldSet>
              </>
            )}
          </S.FieldsContainer>

          <Calendar />

          <Button className="submit-btn" onClick={handleMoveToSecondStep}>
            Следующий шаг
          </Button>
        </S.FirstStepContainer>

        <S.SecondStepContainer ref={secondStepElementRef}>
          {renderSecondStepTitle()}

          <S.Divider className="second-step-divider" />

          <S.CountriesListContainer>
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

            <S.AddCountryButton onClick={addNewCountryToVisit}>
              Добавить страну
            </S.AddCountryButton>
          </S.CountriesListContainer>

          <S.ControlsContainer>
            <Button className="submit-btn" onClick={handleMoveToThirdStep}>
              Следующий шаг
            </Button>
            <button
              className="route-move-back-btn"
              onClick={handleMoveToFirstStep}
            >
              На шаг назад
            </button>
          </S.ControlsContainer>
        </S.SecondStepContainer>

        <S.ThirdStepContainer ref={thirdStepElementRef}>
          {renderThirdStepTitle()}

          {!mobile && <S.Divider className="third-step-divider" />}

          <S.CountriesActivitiesContainer>
            {assignedCountries.map(({ countryName, id }, index, self) => (
              <PlanArea
                countryName={countryName!}
                key={id}
                index={index}
                isLastOne={index === self.length - 1}
              />
            ))}
          </S.CountriesActivitiesContainer>

          <S.ControlsContainer>
            <Button className="submit-btn" onClick={handleMoveToThirdStep}>
              Отправить
            </Button>
            <button
              className="route-move-back-btn"
              onClick={handleMoveToSecondStep}
            >
              на шаг назад
            </button>
          </S.ControlsContainer>
        </S.ThirdStepContainer>
      </S.Content>
    </S.Container>
  );
};
