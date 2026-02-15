import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { Company } from "./company.entity";
import { GameEngineLogo } from "./game-engine-logo.entity";
import { Platform } from "./platform.entity";

/**
 * Video game engines such as unreal engine.
 *
 * https://api.igdb.com/v4/game_engines
 * @see https://api-docs.igdb.com/#game-engine
 */
@Entity("game_engines")
export class GameEngine {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Companies who used this game engine */
  @ManyToMany(() => Company)
  @JoinTable({ name: "game_engines_companies" })
  companies?: Company[];

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** Description of the game engine */
  @Column({ type: "varchar", nullable: true, comment: "Description of the game engine" })
  description?: string;

  /** Logo of the game engine */
  @ManyToOne(() => GameEngineLogo, { nullable: true })
  @JoinColumn({ name: "logo_id" })
  logo?: GameEngineLogo;

  /** Name of the game engine */
  @Column({ type: "varchar", nullable: true, comment: "Name of the game engine" })
  name?: string;

  /** Platforms this game engine was deployed on */
  @ManyToMany(() => Platform)
  @JoinTable({ name: "game_engines_platforms" })
  platforms?: Platform[];

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
