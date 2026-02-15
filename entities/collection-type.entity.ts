import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * Enums for collection types.
 *
 * https://api.igdb.com/v4/collection_types
 * @see https://api-docs.igdb.com/#collection-type
 */
@Entity("collection_types")
export class CollectionType {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** Description of the collection type. */
  @Column({ type: "varchar", nullable: true, comment: "Description of the collection type." })
  description?: string;

  /** The name of the collection type */
  @Column({ type: "varchar", nullable: true, comment: "The name of the collection type" })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
