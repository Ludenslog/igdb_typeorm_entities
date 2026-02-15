import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Company } from "./company.entity";
import { Game } from "./game.entity";

/**
 * https://api.igdb.com/v4/involved_companies
 * @see https://api-docs.igdb.com/#involved-company
 */
@Entity("involved_companies")
export class InvolvedCompany {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: "company_id" })
  company?: Company;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  @Column({ type: "boolean", nullable: true })
  developer?: boolean;

  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  @Column({ type: "boolean", nullable: true })
  porting?: boolean;

  @Column({ type: "boolean", nullable: true })
  publisher?: boolean;

  @Column({ type: "boolean", nullable: true })
  supporting?: boolean;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
