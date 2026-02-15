import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { Game } from "./game.entity";

/**
 * A list of video game franchises such as Star Wars.
 *
 * https://api.igdb.com/v4/franchises
 * @see https://api-docs.igdb.com/#franchise
 */
@Entity("franchises")
export class Franchise {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The games that are associated with this franchise */
  @ManyToMany(() => Game)
  @JoinTable({ name: "franchises_games" })
  games?: Game[];

  /** The name of the franchise */
  @Column({ type: "varchar", nullable: true, comment: "The name of the franchise" })
  name?: string;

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
