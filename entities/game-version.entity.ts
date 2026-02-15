import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { GameVersionFeature } from "./game-version-feature.entity";
import { Game } from "./game.entity";

/**
 * Details about game editions and versions.
 *
 * https://api.igdb.com/v4/game_versions
 * @see https://api-docs.igdb.com/#game-version
 */
@Entity("game_versions")
export class GameVersion {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** Features and descriptions of what makes each version/edition different from the main game */
  @ManyToMany(() => GameVersionFeature)
  @JoinTable({ name: "game_versions_features" })
  features?: GameVersionFeature[];

  /** The game these versions/editions are of */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** Game Versions and Editions */
  @ManyToMany(() => Game)
  @JoinTable({ name: "game_versions_games" })
  games?: Game[];

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
