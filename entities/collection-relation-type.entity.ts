import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { CollectionType } from "./collection-type.entity";

/**
 * Collection Relation Types
 *
 * https://api.igdb.com/v4/collection_relation_types
 * @see https://api-docs.igdb.com/#collection-relation-type
 */
@Entity("collection_relation_types")
export class CollectionRelationType {
  @PrimaryColumn()
  id!: number;

  /** The allowed child collection type */
  @ManyToOne(() => CollectionType, { nullable: true })
  @JoinColumn({ name: "allowed_child_type_id" })
  allowed_child_type?: CollectionType;

  /** The allowed child collection type */
  @ManyToOne(() => CollectionType, { nullable: true })
  @JoinColumn({ name: "allowed_parent_type_id" })
  allowed_parent_type?: CollectionType;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The relationship type description */
  @Column({ type: "varchar", nullable: true, comment: "The relationship type description" })
  description?: string;

  /** The relationship type name */
  @Column({ type: "varchar", nullable: true, comment: "The relationship type name" })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
