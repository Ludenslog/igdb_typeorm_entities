import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * A collection of closely related platforms
 *
 * https://api.igdb.com/v4/platform_families
 * @see https://api-docs.igdb.com/#platform-family
 */
@Entity("platform_families")
export class PlatformFamily {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The name of the platform family */
  @Column({ type: "varchar", nullable: true, comment: "The name of the platform family" })
  name?: string;

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;
}
