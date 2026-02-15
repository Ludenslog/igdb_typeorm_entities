import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { GameVersionFeatureCategoryEnum } from "../enums";
import { GameVersionFeatureValue } from "./game-version-feature-value.entity";

/**
 * Features and descriptions of what makes each version/edition different from the main game
 *
 * https://api.igdb.com/v4/game_version_features
 * @see https://api-docs.igdb.com/#game-version-feature
 */
@Entity("game_version_features")
export class GameVersionFeature {
  @PrimaryColumn()
  id!: number;

  /** The category of the feature description */
  @Column({ type: "int", nullable: true, comment: "The category of the feature description" })
  category?: GameVersionFeatureCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The description of the feature */
  @Column({ type: "varchar", nullable: true, comment: "The description of the feature" })
  description?: string;

  /** Position of this feature in the list of features */
  @Column({ type: "int", nullable: true, comment: "Position of this feature in the list of features" })
  position?: number;

  /** The title of the feature */
  @Column({ type: "varchar", nullable: true, comment: "The title of the feature" })
  title?: string;

  /** The bool/text value of the feature */
  @ManyToMany(() => GameVersionFeatureValue)
  @JoinTable({ name: "game_version_features_values" })
  values?: GameVersionFeatureValue[];
}
