import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

/**
 * The logos of developers and publishers
 *
 * https://api.igdb.com/v4/company_logos
 * @see https://api-docs.igdb.com/#company-logo
 */
@Entity("company_logos")
export class CompanyLogo {
  @PrimaryColumn()
  id!: number;

  @Column({ type: "boolean", nullable: true })
  alpha_channel?: boolean;

  @Column({ type: "boolean", nullable: true })
  animated?: boolean;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The height of the image in pixels */
  @Column({ type: "int", nullable: true, comment: "The height of the image in pixels" })
  height?: number;

  /** The ID of the image used to construct an IGDB image link */
  @Column({ type: "varchar", nullable: true, comment: "The ID of the image used to construct an IGDB image link" })
  image_id?: string;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** The width of the image in pixels */
  @Column({ type: "int", nullable: true, comment: "The width of the image in pixels" })
  width?: number;
}
