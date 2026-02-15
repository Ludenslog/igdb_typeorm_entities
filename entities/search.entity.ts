import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Character } from "./character.entity";
import { Collection } from "./collection.entity";
import { Company } from "./company.entity";
import { Game } from "./game.entity";
import { Platform } from "./platform.entity";
import { Theme } from "./theme.entity";

/**
 * https://api.igdb.com/v4/search
 * @see https://api-docs.igdb.com/#search
 */
@Entity("search")
export class Search {
  @PrimaryColumn()
  id!: number;

  @Column({ type: "varchar", nullable: true })
  alternative_name?: string;

  @ManyToOne(() => Character, { nullable: true })
  @JoinColumn({ name: "character_id" })
  character?: Character;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  @ManyToOne(() => Collection, { nullable: true })
  @JoinColumn({ name: "collection_id" })
  collection?: Collection;

  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: "company_id" })
  company?: Company;

  @Column({ type: "varchar", nullable: true })
  description?: string;

  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  @ManyToOne(() => Platform, { nullable: true })
  @JoinColumn({ name: "platform_id" })
  platform?: Platform;

  /** The date this item was initially published by the third party */
  @Column({ type: "bigint", nullable: true, comment: "The date this item was initially published by the third party" })
  published_at?: number;

  @Column({ type: "int", nullable: true })
  test_dummy?: number;

  @ManyToOne(() => Theme, { nullable: true })
  @JoinColumn({ name: "theme_id" })
  theme?: Theme;
}
