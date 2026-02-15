import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Company } from "./company.entity";

/**
 * A platform developer
 *
 * https://api.igdb.com/v4/platform_version_companies
 * @see https://api-docs.igdb.com/#platform-version-company
 */
@Entity("platform_version_companies")
export class PlatformVersionCompany {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Any notable comments about the developer */
  @Column({ type: "varchar", nullable: true, comment: "Any notable comments about the developer" })
  comment?: string;

  /** The company responsible for developing this platform version */
  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: "company_id" })
  company?: Company;

  @Column({ type: "boolean", nullable: true })
  developer?: boolean;

  @Column({ type: "boolean", nullable: true })
  manufacturer?: boolean;
}
