import { useMemo, type ChangeEvent } from "react";
import { useFormContext } from "react-hook-form";

import {
  Food,
  FoodTablet,
  FoodTabletTranslated,
  FoodTranslated,
  Hobby,
  HobbyTablet,
  HobbyTabletTranslated,
  HobbyTranslated,
  Music,
  MusicTranslated,
  Transport,
} from "../../../../modules/Catalog/constants";
import type { FormValues } from "../../../../modules/Catalog/types";
import type { TransportTypes } from "../../../FollowerCard/types";

import { useGetResolution } from "../../../../hooks/useGetResolutions";

type LevelChangeHandler = (value: string | number) => void;

export const useFilterForm = () => {
  const { watch, setValue, control } = useFormContext<FormValues>();
  const { tablet, desktop } = useGetResolution();

  const hobbiesWatcher = watch("hobbies") || [];
  const musicWatcher = watch("music") || [];
  const foodWatcher = watch("food") || [];
  const transportWatcherRaw = watch("transport");
  const transportWatcher = useMemo(
    () => transportWatcherRaw ?? [],
    [transportWatcherRaw],
  );

  const hobbiesList = Object.keys(tablet ? HobbyTablet : Hobby);
  const musicList = Object.keys(Music);
  const foodList = Object.keys(tablet ? FoodTablet : Food);
  const transportList = useMemo(() => Object.keys(Transport), []);

  const transportMap = useMemo(() => {
    return transportList.reduce<TransportTypes>((acc, item) => {
      acc[item as Transport] = transportWatcher.includes(item as Transport);

      return acc;
    }, {} as TransportTypes);
  }, [transportWatcher, transportList]);

  const handleHobbyChange = (item: string, isChecked: boolean) => {
    if (isChecked) {
      setValue("hobbies", [...hobbiesWatcher, item as Hobby]);
    } else {
      setValue(
        "hobbies",
        hobbiesWatcher.filter((subItem) => subItem !== item),
      );
    }
  };

  const handleMusicChange = (item: string, isChecked: boolean) => {
    if (isChecked) {
      setValue("music", [...musicWatcher, item as Music]);
    } else {
      setValue(
        "music",
        musicWatcher.filter((subItem) => subItem !== item),
      );
    }
  };

  const handleFoodChange = (item: string, isChecked: boolean) => {
    if (isChecked) {
      setValue("food", [...foodWatcher, item as Food]);
    } else {
      setValue(
        "food",
        foodWatcher.filter((subItem) => subItem !== item),
      );
    }
  };

  const handleTransportToggle = (type: string) => {
    console.log("type", type);

    if (transportWatcher.includes(type as Transport)) {
      setValue(
        "transport",
        transportWatcher.filter((subItem) => subItem !== type),
      );
    } else {
      setValue("transport", [...transportWatcher, type as Transport]);
    }
  };

  const getLevelChangeHandler =
    (onChange: LevelChangeHandler) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(event.target.value);

      if (event.target.value === "") {
        onChange("");
        return;
      }
      if (!isNaN(val) && val >= 0 && val <= 100) {
        onChange(val);
      }
    };

  return {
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
    hobbySource: tablet ? HobbyTabletTranslated : HobbyTranslated,
    musicSource: MusicTranslated,
    foodSource: tablet ? FoodTabletTranslated : FoodTranslated,
    handleHobbyChange,
    handleMusicChange,
    handleFoodChange,
    handleTransportToggle,
    getLevelChangeHandler,
  };
};
