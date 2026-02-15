import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Game } from "./game.entity";
import { Language } from "./language.entity";
import { LanguageSupportType } from "./language-support-type.entity";

/**
 * Games can be played with different languages for voice acting, subtitles, or the interface language.
 *
 * https://api.igdb.com/v4/language_supports
 * @see https://api-docs.igdb.com/#language-support
 */
@Entity("language_supports")
export class LanguageSupport {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  @ManyToOne(() => Language, { nullable: true })
  @JoinColumn({ name: "language_id" })
  language?: Language;

  @ManyToOne(() => LanguageSupportType, { nullable: true })
  @JoinColumn({ name: "language_support_type_id" })
  language_support_type?: LanguageSupportType;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
