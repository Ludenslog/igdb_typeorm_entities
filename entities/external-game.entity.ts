import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { ExternalGameCategoryEnum, ExternalGameMediaEnum } from "../enums";
import { ExternalGameSource } from "./external-game-source.entity";
import { Game } from "./game.entity";
import { GameReleaseFormat } from "./game-release-format.entity";
import { Platform } from "./platform.entity";

/**
 * Game IDs on other services
 *
 * https://api.igdb.com/v4/external_games
 * @see https://api-docs.igdb.com/#external-game
 */
@Entity("external_games")
export class ExternalGame {
  @PrimaryColumn()
  id!: number;

  /** @deprecated Use external_game_source instead */
  @Column({ type: "int", nullable: true, comment: "Use external_game_source instead" })
  category?: ExternalGameCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The ISO country code of the external game product. */
  @Column({ type: "simple-array", nullable: true, comment: "The ISO country code of the external game product." })
  countries?: number[];

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The source of the external game. */
  @ManyToOne(() => ExternalGameSource, { nullable: true })
  @JoinColumn({ name: "external_game_source_id" })
  external_game_source?: ExternalGameSource;

  /** The IGDB ID of the game */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** The release format of the external game. */
  @ManyToOne(() => GameReleaseFormat, { nullable: true })
  @JoinColumn({ name: "game_release_format_id" })
  game_release_format?: GameReleaseFormat;

  /** @deprecated Use game_release_format instead */
  @Column({ type: "int", nullable: true, comment: "Use game_release_format instead" })
  media?: ExternalGameMediaEnum | number;

  /** The name of the game according to the other service */
  @Column({ type: "varchar", nullable: true, comment: "The name of the game according to the other service" })
  name?: string;

  /** The platform of the external game product. */
  @ManyToOne(() => Platform, { nullable: true })
  @JoinColumn({ name: "platform_id" })
  platform?: Platform;

  /** The other services ID for this game */
  @Column({ type: "varchar", nullable: true, comment: "The other services ID for this game" })
  uid?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** The year in full (2018) */
  @Column({ type: "int", nullable: true, comment: "The year in full (2018)" })
  year?: number;
}
