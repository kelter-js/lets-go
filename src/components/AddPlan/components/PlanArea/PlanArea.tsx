import type { FC } from "react";
import { Container, PlanTitleContainer } from "./PlanArea.styled";
import type { PlanAreaProps } from "./types";
import { Typography } from "../../../common/Typography";
import { Icon } from "../../../Icon";
import { TRANSLATED_COUNTRIES, COUNTRY_FLAGS_LIST } from "../../constants";
import { TextArea } from "../../../common/TextArea";

export const PlanArea: FC<PlanAreaProps> = ({
  index,
  countryName,
  isLastOne,
}) => {
  const flag: string | null =
    countryName in COUNTRY_FLAGS_LIST
      ? // @ts-expect-error - COUNTRY_FLAGS_LIST is typed with a subset of COUNTRIES keys
        COUNTRY_FLAGS_LIST[countryName]
      : null;

  return (
    <Container isLastOne={isLastOne} isFirst={index === 0}>
      <PlanTitleContainer>
        <Typography className="title">
          {TRANSLATED_COUNTRIES[countryName]}
        </Typography>

        {flag && <Icon className="icon" iconPath={flag} />}
      </PlanTitleContainer>

      <TextArea
        className="textarea"
        placeholder="План действий"
        name={`countriesToVisitList.${index}.text`}
      ></TextArea>
    </Container>
  );
};
