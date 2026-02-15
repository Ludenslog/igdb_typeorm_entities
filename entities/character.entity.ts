import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { CharacterGenderEnum, CharacterSpeciesEnum } from "../enums";
import { CharacterGender } from "./character-gender.entity";
import { CharacterSpecie } from "./character-specie.entity";
import { Game } from "./game.entity";
import { CharacterMugShot } from "./character-mug-shot.entity";

/**
 * Video game characters
 *
 * https://api.igdb.com/v4/characters
 * @see https://api-docs.igdb.com/#character
 */
@Entity("characters")
export class Character {
  @PrimaryColumn()
  id!: number;

  /** Alternative names for a character */
  @Column({ type: "simple-array", nullable: true, comment: "Alternative names for a character" })
  akas?: string[];

  @ManyToOne(() => CharacterGender, { nullable: true })
  @JoinColumn({ name: "character_gender_id" })
  character_gender?: CharacterGender;

  @ManyToOne(() => CharacterSpecie, { nullable: true })
  @JoinColumn({ name: "character_species_id" })
  character_species?: CharacterSpecie;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** A characters country of origin */
  @Column({ type: "varchar", nullable: true, comment: "A characters country of origin" })
  country_name?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** A text describing a character */
  @Column({ type: "varchar", nullable: true, comment: "A text describing a character" })
  description?: string;

  @ManyToMany(() => Game)
  @JoinTable({ name: "characters_games" })
  games?: Game[];

  /** @deprecated Use character_gender instead */
  @Column({ type: "int", nullable: true, comment: "Use character_gender instead" })
  gender?: CharacterGenderEnum | number;

  /** An image depicting a character */
  @ManyToOne(() => CharacterMugShot, { nullable: true })
  @JoinColumn({ name: "mug_shot_id" })
  mug_shot?: CharacterMugShot;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** @deprecated Use character_species instead */
  @Column({ type: "int", nullable: true, comment: "Use character_species instead" })
  species?: CharacterSpeciesEnum | number;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
