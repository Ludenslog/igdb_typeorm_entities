import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { CollectionRelation } from "./collection-relation.entity";
import { Game } from "./game.entity";
import { CollectionType } from "./collection-type.entity";

/**
 * Collection, AKA Series
 *
 * https://api.igdb.com/v4/collections
 * @see https://api-docs.igdb.com/#collection
 */
@Entity("collections")
export class Collection {
  @PrimaryColumn()
  id!: number;

  @ManyToMany(() => CollectionRelation)
  @JoinTable({ name: "collections_as_child_relations" })
  as_child_relations?: CollectionRelation[];

  @ManyToMany(() => CollectionRelation)
  @JoinTable({ name: "collections_as_parent_relations" })
  as_parent_relations?: CollectionRelation[];

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The games that are associated with this collection */
  @ManyToMany(() => Game)
  @JoinTable({ name: "collections_games" })
  games?: Game[];

  /** Umbrella term for a collection of games */
  @Column({ type: "varchar", nullable: true, comment: "Umbrella term for a collection of games" })
  name?: string;

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** The type of collection */
  @ManyToOne(() => CollectionType, { nullable: true })
  @JoinColumn({ name: "type_id" })
  type?: CollectionType;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
