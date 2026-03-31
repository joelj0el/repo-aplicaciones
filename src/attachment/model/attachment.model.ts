import { Note } from "src/note/model/note.model";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'attachment' })
export class Attachment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Note, data => data.id, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'note_id' })
    note: Note;

    @Column()
    file_name: string;

    @Column()
    file_type: string;

    @Column({ nullable: true })
    file_size: number;

    @Column({ type: 'bytea' })
    file_data: Buffer;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
