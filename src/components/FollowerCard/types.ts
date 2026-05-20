export interface FollowerCardProps {
  level: number;
  name: string;
  avatar: string;
  flags: string[];
  tags: string[];
  transportTypes: TransportTypes;
}

export interface TransportTypes {
  air: boolean;
  bicycle: boolean;
  bus: boolean;
  run: boolean;
}
