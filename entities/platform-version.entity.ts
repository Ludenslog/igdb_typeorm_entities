import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { PlatformVersionCompany } from "./platform-version-company.entity";
import { PlatformLogo } from "./platform-logo.entity";
import { PlatformVersionReleaseDate } from "./platform-version-release-date.entity";

/**
 * https://api.igdb.com/v4/platform_versions
 * @see https://api-docs.igdb.com/#platform-version
 */
@Entity("platform_versions")
export class PlatformVersion {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Who developed this platform version */
  @ManyToMany(() => PlatformVersionCompany)
  @JoinTable({ name: "platform_versions_companies" })
  companies?: PlatformVersionCompany[];

  /** The network capabilities */
  @Column({ type: "varchar", nullable: true, comment: "The network capabilities" })
  connectivity?: string;

  /** The integrated control processing unit */
  @Column({ type: "varchar", nullable: true, comment: "The integrated control processing unit" })
  cpu?: string;

  /** The graphics chipset */
  @Column({ type: "varchar", nullable: true, comment: "The graphics chipset" })
  graphics?: string;

  /** Who manufactured this version of the platform */
  @ManyToOne(() => PlatformVersionCompany, { nullable: true })
  @JoinColumn({ name: "main_manufacturer_id" })
  main_manufacturer?: PlatformVersionCompany;

  /** The type of media this version accepted */
  @Column({ type: "varchar", nullable: true, comment: "The type of media this version accepted" })
  media?: string;

  /** How much memory there is */
  @Column({ type: "varchar", nullable: true, comment: "How much memory there is" })
  memory?: string;

  /** The name of the platform version */
  @Column({ type: "varchar", nullable: true, comment: "The name of the platform version" })
  name?: string;

  /** The operating system installed on the platform version */
  @Column({ type: "varchar", nullable: true, comment: "The operating system installed on the platform version" })
  os?: string;

  /** The output video rate */
  @Column({ type: "varchar", nullable: true, comment: "The output video rate" })
  output?: string;

  /** The logo of this platform version */
  @ManyToOne(() => PlatformLogo, { nullable: true })
  @JoinColumn({ name: "platform_logo_id" })
  platform_logo?: PlatformLogo;

  /** When this platform was released */
  @ManyToMany(() => PlatformVersionReleaseDate)
  @JoinTable({ name: "platform_versions_platform_version_release_dates" })
  platform_version_release_dates?: PlatformVersionReleaseDate[];

  /** The maximum resolution */
  @Column({ type: "varchar", nullable: true, comment: "The maximum resolution" })
  resolutions?: string;

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** The sound chipset */
  @Column({ type: "varchar", nullable: true, comment: "The sound chipset" })
  sound?: string;

  /** How much storage there is */
  @Column({ type: "varchar", nullable: true, comment: "How much storage there is" })
  storage?: string;

  /** A short summary */
  @Column({ type: "varchar", nullable: true, comment: "A short summary" })
  summary?: string;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;
}
