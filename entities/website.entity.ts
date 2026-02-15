import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { WebsiteCategoryEnum } from "../enums";
import { Game } from "./game.entity";
import { WebsiteType } from "./website-type.entity";

/**
 * A website url, usually associated with a game
 *
 * https://api.igdb.com/v4/websites
 * @see https://api-docs.igdb.com/#website
 */
@Entity("websites")
export class Website {
  @PrimaryColumn()
  id!: number;

  /** @deprecated Use type instead */
  @Column({ type: "int", nullable: true, comment: "Use type instead" })
  category?: WebsiteCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The game this website is associated with */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  @Column({ type: "boolean", nullable: true })
  trusted?: boolean;

  /** The website type associated with the website */
  @ManyToOne(() => WebsiteType, { nullable: true })
  @JoinColumn({ name: "type_id" })
  type?: WebsiteType;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
