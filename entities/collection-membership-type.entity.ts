import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { CollectionType } from "./collection-type.entity";

/**
 * Enums for collection membership types.
 *
 * https://api.igdb.com/v4/collection_membership_types
 * @see https://api-docs.igdb.com/#collection-membership-type
 */
@Entity("collection_membership_types")
export class CollectionMembershipType {
  @PrimaryColumn()
  id!: number;

  /** The allowed collection type */
  @ManyToOne(() => CollectionType, { nullable: true })
  @JoinColumn({ name: "allowed_collection_type_id" })
  allowed_collection_type?: CollectionType;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** Description of the membership type. */
  @Column({ type: "varchar", nullable: true, comment: "Description of the membership type." })
  description?: string;

  /** The membership type name */
  @Column({ type: "varchar", nullable: true, comment: "The membership type name" })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
