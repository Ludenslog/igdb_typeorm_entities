import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { CompanyChangeDateCategoryEnum, CompanyStartDateCategoryEnum } from "../enums";
import { DateFormat } from "./date-format.entity";
import { Game } from "./game.entity";
import { CompanyLogo } from "./company-logo.entity";
import { CompanyStatus } from "./company-status.entity";
import { CompanyWebsite } from "./company-website.entity";

/**
 * Video game companies. Both publishers & developers
 *
 * https://api.igdb.com/v4/companies
 * @see https://api-docs.igdb.com/#company
 */
@Entity("companies")
export class Company {
  @PrimaryColumn()
  id!: number;

  /** The data when a company got a new ID */
  @Column({ type: "bigint", nullable: true, comment: "The data when a company got a new ID" })
  change_date?: number;

  /** @deprecated Use change_date_format instead */
  @Column({ type: "int", nullable: true, comment: "Use change_date_format instead" })
  change_date_category?: CompanyChangeDateCategoryEnum | number;

  /** The format of the change date */
  @ManyToOne(() => DateFormat, { nullable: true })
  @JoinColumn({ name: "change_date_format_id" })
  change_date_format?: DateFormat;

  /** The new ID for a company that has gone through a merger or restructuring */
  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: "changed_company_id_id" })
  changed_company_id?: Company;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** ISO 3166-1 country code */
  @Column({ type: "int", nullable: true, comment: "ISO 3166-1 country code" })
  country?: number;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** A free text description of a company */
  @Column({ type: "varchar", nullable: true, comment: "A free text description of a company" })
  description?: string;

  /** An array of games that a company has developed */
  @ManyToMany(() => Game)
  @JoinTable({ name: "companies_developed" })
  developed?: Game[];

  /** The company’s logo */
  @ManyToOne(() => CompanyLogo, { nullable: true })
  @JoinColumn({ name: "logo_id" })
  logo?: CompanyLogo;

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** A company with a controlling interest in a specific company */
  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: "parent_id" })
  parent?: Company;

  /** An array of games that a company has published */
  @ManyToMany(() => Game)
  @JoinTable({ name: "companies_published" })
  published?: Game[];

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** The date a company was founded */
  @Column({ type: "bigint", nullable: true, comment: "The date a company was founded" })
  start_date?: number;

  /** @deprecated Use start_date_format instead */
  @Column({ type: "int", nullable: true, comment: "Use start_date_format instead" })
  start_date_category?: CompanyStartDateCategoryEnum | number;

  /** The format of the start date */
  @ManyToOne(() => DateFormat, { nullable: true })
  @JoinColumn({ name: "start_date_format_id" })
  start_date_format?: DateFormat;

  /** The status of the company */
  @ManyToOne(() => CompanyStatus, { nullable: true })
  @JoinColumn({ name: "status_id" })
  status?: CompanyStatus;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** The companies official websites */
  @ManyToMany(() => CompanyWebsite)
  @JoinTable({ name: "companies_websites" })
  websites?: CompanyWebsite[];
}
