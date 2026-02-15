import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { GameVersionFeatureValueIncludedFeatureEnum } from "../enums";
import { Game } from "./game.entity";
import { GameVersionFeature } from "./game-version-feature.entity";

/**
 * The bool/text value of the feature
 *
 * https://api.igdb.com/v4/game_version_feature_values
 * @see https://api-docs.igdb.com/#game-version-feature-value
 */
@Entity("game_version_feature_values")
export class GameVersionFeatureValue {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The version/edition this value refers to */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** The id of the game feature */
  @ManyToOne(() => GameVersionFeature, { nullable: true })
  @JoinColumn({ name: "game_feature_id" })
  game_feature?: GameVersionFeature;

  /** The boole value of this feature */
  @Column({ type: "int", nullable: true, comment: "The boole value of this feature" })
  included_feature?: GameVersionFeatureValueIncludedFeatureEnum | number;

  /** The text value of this feature */
  @Column({ type: "varchar", nullable: true, comment: "The text value of this feature" })
  note?: string;
}
