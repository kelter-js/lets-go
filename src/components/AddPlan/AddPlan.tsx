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
} from "./AddPlan.styled";
import { Typography } from "../common/Typography";
import { ORNAMENT } from "./constants";
import { useFormContext, Controller } from "react-hook-form";
import type { FormValues } from "../../modules/Form/Form";

export const AddPlan = () => {
  const { control, setValue } = useFormContext<FormValues>();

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
                      onClick={() => field.onChange(fieldValue--)}
                      className="decr"
                    >
                      —
                    </button>
                    <FieldInput type="number" {...field} value={fieldValue} />
                    <button
                      className="inc"
                      onClick={() => field.onChange(fieldValue++)}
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
                      onClick={() => field.onChange(fieldValue--)}
                      className="decr"
                    >
                      —
                    </button>
                    <FieldInput type="number" {...field} value={fieldValue} />
                    <button
                      className="inc"
                      onClick={() => field.onChange(fieldValue++)}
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
        </FirstStepContainer>
      </Content>
    </Container>
  );
};
