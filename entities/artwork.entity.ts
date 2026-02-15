import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { ArtworkType } from "./artwork-type.entity";
import { Game } from "./game.entity";

/**
 * Official artworks (resolution and aspect ratio may vary)
 *
 * https://api.igdb.com/v4/artworks
 * @see https://api-docs.igdb.com/#artwork
 */
@Entity("artworks")
export class Artwork {
  @PrimaryColumn()
  id!: number;

  @Column({ type: "boolean", nullable: true })
  alpha_channel?: boolean;

  @Column({ type: "boolean", nullable: true })
  animated?: boolean;

  /** The artwork type */
  @ManyToOne(() => ArtworkType, { nullable: true })
  @JoinColumn({ name: "artwork_type_id" })
  artwork_type?: ArtworkType;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The game this artwork is associated with */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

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
