export interface FollowerCardProps {
  level: number;
  name: string;
  avatar: string;
  flags: string[];
  tags: string[];
  transportTypes: TransportTypes;
}

export interface TransportTypes {
  Air: boolean;
  Bicycle: boolean;
  Bus: boolean;
  Run: boolean;
}
