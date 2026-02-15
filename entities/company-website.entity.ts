import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { CompanyWebsiteCategoryEnum } from "../enums";
import { WebsiteType } from "./website-type.entity";

/**
 * Company Website
 *
 * https://api.igdb.com/v4/company_websites
 * @see https://api-docs.igdb.com/#company-website
 */
@Entity("company_websites")
export class CompanyWebsite {
  @PrimaryColumn()
  id!: number;

  /** @deprecated Use type instead */
  @Column({ type: "int", nullable: true, comment: "Use type instead" })
  category?: CompanyWebsiteCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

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
