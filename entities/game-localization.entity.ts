import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Cover } from "./cover.entity";
import { Game } from "./game.entity";
import { Region } from "./region.entity";

/**
 * Game localization for a game
 *
 * https://api.igdb.com/v4/game_localizations
 * @see https://api-docs.igdb.com/#game-localization
 */
@Entity("game_localizations")
export class GameLocalization {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The cover of this game localization */
  @ManyToOne(() => Cover, { nullable: true })
  @JoinColumn({ name: "cover_id" })
  cover?: Cover;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The Game the localization belongs to */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** The Region of the localization */
  @ManyToOne(() => Region, { nullable: true })
  @JoinColumn({ name: "region_id" })
  region?: Region;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
