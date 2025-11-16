import { Column, Model, Table, DataType } from "sequelize-typescript";
import { Role } from "src/shared/constants/role.enum";

@Table({ tableName: "auth" })
export class Auth extends Model<Auth, Partial<Auth>> {

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    username: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    password: string;

    @Column({
        type: DataType.ENUM(...Object.keys(Role)),
        allowNull: false,
        defaultValue: Role.User
    })
    role: Role;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false,
        allowNull: true
    })
    isVerified: boolean;

    @Column({
        type: DataType.INTEGER,
        allowNull: true
    })
    otp: number;

    @Column({
        type: DataType.BIGINT,
        allowNull: true
    })
    otpTime: number;
}
