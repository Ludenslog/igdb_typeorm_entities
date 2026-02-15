import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { EventNetwork } from "./event-network.entity";

/**
 * Social networks related to the event like twitter, facebook and youtube
 *
 * https://api.igdb.com/v4/network_types
 * @see https://api-docs.igdb.com/#network-type
 */
@Entity("network_types")
export class NetworkType {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** Urls associated with the event type */
  @ManyToMany(() => EventNetwork)
  @JoinTable({ name: "network_types_event_networks" })
  event_networks?: EventNetwork[];

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
