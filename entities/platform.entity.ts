import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { PlatformCategoryEnum } from "../enums";
import { PlatformFamily } from "./platform-family.entity";
import { PlatformLogo } from "./platform-logo.entity";
import { PlatformType } from "./platform-type.entity";
import { PlatformVersion } from "./platform-version.entity";
import { PlatformWebsite } from "./platform-website.entity";

/**
 * The hardware used to run the game or game delivery network
 *
 * https://api.igdb.com/v4/platforms
 * @see https://api-docs.igdb.com/#platform
 */
@Entity("platforms")
export class Platform {
  @PrimaryColumn()
  id!: number;

  /** An abbreviation of the platform name */
  @Column({ type: "varchar", nullable: true, comment: "An abbreviation of the platform name" })
  abbreviation?: string;

  /** An alternative name for the platform */
  @Column({ type: "varchar", nullable: true, comment: "An alternative name for the platform" })
  alternative_name?: string;

  /** @deprecated Use platform_type instead */
  @Column({ type: "int", nullable: true, comment: "Use platform_type instead" })
  category?: PlatformCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The generation of the platform */
  @Column({ type: "int", nullable: true, comment: "The generation of the platform" })
  generation?: number;

  /** The name of the platform */
  @Column({ type: "varchar", nullable: true, comment: "The name of the platform" })
  name?: string;

  /** The family of platforms this one belongs to */
  @ManyToOne(() => PlatformFamily, { nullable: true })
  @JoinColumn({ name: "platform_family_id" })
  platform_family?: PlatformFamily;

  /** The logo of the first Version of this platform */
  @ManyToOne(() => PlatformLogo, { nullable: true })
  @JoinColumn({ name: "platform_logo_id" })
  platform_logo?: PlatformLogo;

  /** The type of the platform */
  @ManyToOne(() => PlatformType, { nullable: true })
  @JoinColumn({ name: "platform_type_id" })
  platform_type?: PlatformType;

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** The summary of the first Version of this platform */
  @Column({ type: "varchar", nullable: true, comment: "The summary of the first Version of this platform" })
  summary?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** Associated versions of this platform */
  @ManyToMany(() => PlatformVersion)
  @JoinTable({ name: "platforms_versions" })
  versions?: PlatformVersion[];

  /** The main website */
  @ManyToMany(() => PlatformWebsite)
  @JoinTable({ name: "platforms_websites" })
  websites?: PlatformWebsite[];
}
