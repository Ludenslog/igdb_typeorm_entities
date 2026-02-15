import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Collection } from "./collection.entity";
import { CollectionRelationType } from "./collection-relation-type.entity";

/**
 * Describes Relationship between Collections.
 *
 * https://api.igdb.com/v4/collection_relations
 * @see https://api-docs.igdb.com/#collection-relation
 */
@Entity("collection_relations")
export class CollectionRelation {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The child collection of this collection. */
  @ManyToOne(() => Collection, { nullable: true })
  @JoinColumn({ name: "child_collection_id" })
  child_collection?: Collection;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The parent collection of this collection. */
  @ManyToOne(() => Collection, { nullable: true })
  @JoinColumn({ name: "parent_collection_id" })
  parent_collection?: Collection;

  /** The collection relationship type */
  @ManyToOne(() => CollectionRelationType, { nullable: true })
  @JoinColumn({ name: "type_id" })
  type?: CollectionRelationType;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
