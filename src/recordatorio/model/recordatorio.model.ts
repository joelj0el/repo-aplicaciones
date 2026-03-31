import { Note } from "src/note/model/note.model";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'recordatorio' })
export class Recordatorio {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Note, data => data.id, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'note_id' })
    note: Note;

    @Column({ default: true })
    activo: boolean;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}
