import type { ControllerRenderProps } from "react-hook-form";

import type { FormValues } from "../../modules/Form/types";

export type EditableTagsProps = Pick<
  ControllerRenderProps<FormValues, "tags">,
  "value" | "onChange" | "onBlur" | "ref"
>;
