import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Collection } from "./collection.entity";
import { Game } from "./game.entity";
import { CollectionMembershipType } from "./collection-membership-type.entity";

/**
 * The Collection Memberships.
 *
 * https://api.igdb.com/v4/collection_memberships
 * @see https://api-docs.igdb.com/#collection-membership
 */
@Entity("collection_memberships")
export class CollectionMembership {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The collection that is associated with this membership */
  @ManyToOne(() => Collection, { nullable: true })
  @JoinColumn({ name: "collection_id" })
  collection?: Collection;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** The game that is associated with this membership */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** The Collection Membership Type */
  @ManyToOne(() => CollectionMembershipType, { nullable: true })
  @JoinColumn({ name: "type_id" })
  type?: CollectionMembershipType;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;
}
