const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const pgqueri = require('./pqqueri');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const { signToken, setAuthCookie, clearAuthCookie } = require('./middleware/auth');

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432,
});

// m_customer
const get_m_customer = (request, response) => {
    pool.query('SELECT * FROM m_customer ORDER BY id ASC', (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const add_m_customer = (request, response) => {
    const { nama, nopol, alamat, no_hp } = request.body;
    pool.query(
        'INSERT INTO m_customer (nama, nopol, alamat, no_hp) VALUES ($1, $2, $3, $4)',
        [nama, nopol, alamat, no_hp],
        (err) => {
            if (err) {
                console.error(err);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(201).json({ message: 'Data berhasil ditambahkan' });
        }
    );
};

const update_m_customer = (request, response) => {
    const id = request.params.id;
    const { nama, nopol, alamat, no_hp } = request.body;
    pool.query(
        'UPDATE m_customer SET nama = $1, nopol = $2, alamat = $3, no_hp = $4 WHERE id = $5',
        [nama, nopol, alamat, no_hp, id],
        (err) => {
            if (err) {
                console.error(err);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(200).json({ message: 'Data berhasil diubah' });
        }
    );
};

const delete_m_customer = (request, response) => {
    const id = request.params.id;
    pool.query('DELETE FROM m_customer WHERE id = $1', [id], (err) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json({ message: 'Data berhasil dihapus' });
    });
};

// m_supplier
const get_m_supplier = (request, response) => {
    pool.query('SELECT * FROM m_supplier ORDER BY id ASC', (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const add_m_supplier = (request, response) => {
    const { nama, kode, alamat, no_hp, email } = request.body;
    pool.query(
        'INSERT INTO m_supplier (nama, kode, no_hp, alamat, email) VALUES ($1, $2, $3, $4, $5)',
        [nama, kode, no_hp, alamat, email],
        (err) => {
            if (err) {
                console.error(err);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(201).json({ message: 'Data berhasil ditambahkan' });
        }
    );
};

const update_m_supplier = (request, response) => {
    const id = request.params.id;
    const { nama, kode, alamat, no_hp, email } = request.body;
    pool.query(
        'UPDATE m_supplier SET nama = $1, kode = $2, alamat = $3, no_hp = $4, email = $5 WHERE id = $6',
        [nama, kode, alamat, no_hp, email, id],
        (err) => {
            if (err) {
                console.error(err);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(200).json({ message: 'Data berhasil diubah' });
        }
    );
};

const delete_m_supplier = (request, response) => {
    const id = request.params.id;
    pool.query('DELETE FROM m_supplier WHERE id = $1', [id], (err) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json({ message: 'Data berhasil dihapus' });
    });
};

// m_satuan
const get_m_satuan = (request, response) => {
    pool.query('SELECT * FROM m_satuan ORDER BY id ASC', (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const create_m_satuan = (request, response) => {
    const { nama } = request.body;
    pool.query('INSERT INTO m_satuan (nama) VALUES ($1)', [nama], (err) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(201).json({ message: 'Data berhasil ditambahkan' });
    });
};

const update_m_satuan = (request, response) => {
    const id = request.params.id;
    const { nama } = request.body;
    pool.query('UPDATE m_satuan SET nama = $1 WHERE id = $2', [nama, id], (err) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json({ message: 'Data berhasil diubah' });
    });
};

const delete_m_satuan = (request, response) => {
    const id = request.params.id;

    pool.query('SELECT COUNT(*) FROM m_item WHERE id_satuan = $1', [id], (err, result) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }

        const count = parseInt(result.rows[0].count, 10);
        if (count > 0) {
            return response.status(400).json({
                message: 'Tidak dapat menghapus data,\nAda item yang terkait dengan satuan ini',
            });
        }

        pool.query('DELETE FROM m_satuan WHERE id = $1', [id], (deleteErr) => {
            if (deleteErr) {
                console.error(deleteErr.message);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(200).json({ message: 'Data berhasil dihapus' });
        });
    });
};

// m_jenis_item
const get_m_jenis_item = (request, response) => {
    pool.query('SELECT * FROM m_jenis_item ORDER BY nama ASC', (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const create_m_jenis_item = (request, response) => {
    const { kode, nama } = request.body;
    pool.query('INSERT INTO m_jenis_item (kode, nama) VALUES ($1, $2)', [kode, nama], (err) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(201).json({ message: 'Data berhasil ditambahkan' });
    });
};

const update_m_jenis_item = (request, response) => {
    const id = request.params.id;
    const { kode, nama } = request.body;

    pool.query('SELECT COUNT(*) FROM m_item WHERE id_jenis_item = $1', [id], (err, result) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }

        const count = parseInt(result.rows[0].count, 10);
        if (count > 0) {
            return response.status(400).json({
                message: 'Tidak dapat mengubah, ada item yang terkait dengan jenis item ini',
            });
        }

        pool.query(
            'UPDATE m_jenis_item SET kode = $1, nama = $2 WHERE id = $3',
            [kode, nama, id],
            (updateErr) => {
                if (updateErr) {
                    console.error(updateErr.message);
                    return response.status(500).json({ message: 'Internal Server Error' });
                }
                return response.status(200).json({ message: 'Data berhasil diubah' });
            }
        );
    });
};

const delete_m_jenis_item = (request, response) => {
    const id = request.params.id;

    pool.query('SELECT COUNT(*) FROM m_item WHERE id_jenis_item = $1', [id], (err, result) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }

        const count = parseInt(result.rows[0].count, 10);
        if (count > 0) {
            return response.status(400).json({
                message: 'Tidak dapat menghapus data ,\nAda item yang terkait dengan jenis item ini',
            });
        }

        pool.query('DELETE FROM m_jenis_item WHERE id = $1', [id], (deleteErr) => {
            if (deleteErr) {
                console.error(deleteErr.message);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(200).json({ message: 'Data berhasil dihapus' });
        });
    });
};

// m_item
const get_all_item = (request, response) => {
    const page = parseInt(request.query.page, 10) || 1;
    const pageSize = parseInt(request.query.pageSize, 10) || 10;
    const search = request.query.search || '';

    const countQuery = `
        SELECT COUNT(*) AS total 
        FROM m_item
        JOIN m_jenis_item ON m_item.id_jenis_item = m_jenis_item.id
        JOIN m_satuan ON m_item.id_satuan = m_satuan.id
        WHERE m_item.kode ILIKE $1 OR m_item.nama ILIKE $1
    `;

    pool.query(countQuery, [`%${search}%`], (err, countResult) => {
        if (err) {
            return response.status(500).json({ error: err.message });
        }

        const totalItems = parseInt(countResult.rows[0].total, 10);

        const query = `
            SELECT m_item.*, m_jenis_item.nama AS jenis_item_nama, m_satuan.nama AS satuan_nama
            FROM m_item
            JOIN m_jenis_item ON m_item.id_jenis_item = m_jenis_item.id
            JOIN m_satuan ON m_item.id_satuan = m_satuan.id
            WHERE m_item.kode ILIKE $1 OR m_item.nama ILIKE $1
            ORDER BY CAST(m_item.kode AS INTEGER)
            LIMIT $2 OFFSET $3
        `;
        const offset = (page - 1) * pageSize;

        pool.query(query, [`%${search}%`, pageSize, offset], (queryErr, result) => {
            if (queryErr) {
                return response.status(500).json({ error: queryErr.message });
            }

            return response.status(200).json({
                items: result.rows,
                total: totalItems,
            });
        });
    });
};

const get_item_min5 = (request, response) => {
    pool.query(pgqueri.get_item_min5, (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const add_m_item = (request, response) => {
    pool.query('SELECT MAX(CAST(kode AS INTEGER)) AS kode_terakhir FROM m_item', (err, result) => {
        if (err) {
            return response.status(500).json({ message: 'Error in retrieving data' });
        }

        const kodeTerakhir = result.rows[0]?.kode_terakhir || '1000';
        const newKode = (parseInt(kodeTerakhir, 10) + 1).toString().padStart(4, '0');

        const { nama, id_satuan, id_jenis_item, hpp, stok, modal } = request.body;
        pool.query(
            'INSERT INTO m_item (kode, nama, hpp, stok, id_satuan, id_jenis_item, modal) VALUES ($1,$2,$3,$4,$5,$6,$7)',
            [newKode, nama, hpp, stok, id_satuan, id_jenis_item, modal],
            (insertErr) => {
                if (insertErr) {
                    return response.status(500).json({ message: 'Error in inserting data' });
                }
                return response.status(201).json({ message: 'Data berhasil ditambahkan' });
            }
        );
    });
};

const update_m_item = (request, response) => {
    const id = request.params.id;
    const { kode, nama, id_satuan, id_jenis_item, hpp, stok, modal } = request.body;
    pool.query(
        'UPDATE m_item SET kode = $1, nama = $2, id_satuan = $3, id_jenis_item = $4, hpp = $5, stok = $6, modal = $7 WHERE id = $8',
        [kode, nama, id_satuan, id_jenis_item, hpp, stok, modal, id],
        (err) => {
            if (err) {
                console.error(err);
                return response.status(500).json({ message: 'Internal Server Error' });
            }
            return response.status(200).json({ message: 'Data berhasil diubah' });
        }
    );
};

const delete_m_item = (request, response) => {
    const id = request.params.id;
    pool.query('DELETE FROM m_item WHERE id = $1', [id], (err) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json({ message: 'Data berhasil dihapus' });
    });
};

// m_user
const get_m_user = (request, response) => {
    pool.query(pgqueri.get_all_user, (err, result) => {
        if (err) {
            console.error('Error fetching users:', err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const add_m_user = (request, response) => {
    const { pegawai, username, password, id_role } = request.body;

    if (!pegawai || !username || !password || !id_role) {
        return response.status(400).json({ message: 'Data user belum lengkap' });
    }

    const saltRounds = 10;

    bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) {
            console.error('Error hashing password:', err);
            return response.status(500).json({ message: 'Gagal mengenkripsi password' });
        }

        pool.query(
            'INSERT INTO m_user (pegawai, username, password, id_role) VALUES ($1, $2, $3, $4)',
            [pegawai, username, hash, id_role],
            (insertErr) => {
                if (insertErr) {
                    console.error('Error inserting data:', insertErr);
                    return response.status(500).json({ message: 'Gagal menambahkan data user' });
                }
                return response.status(201).json({ message: 'Data berhasil ditambahkan' });
            }
        );
    });
};

const update_m_user = (request, response) => {
    const id = request.params.id;
    const { pegawai, username, password, id_role } = request.body;

    if (!password || String(password).trim() === '') {
        pool.query(
            'UPDATE m_user SET pegawai = $1, username = $2, id_role = $3 WHERE id = $4',
            [pegawai, username, id_role, id],
            (err) => {
                if (err) {
                    console.error('Error updating data:', err);
                    return response.status(500).json({ message: 'Gagal update data user' });
                }
                return response.status(200).json({ message: 'Data berhasil diupdate' });
            }
        );
        return;
    }

    const saltRounds = 10;

    bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) {
            console.error('Error hashing password:', err);
            return response.status(500).json({ message: 'Gagal mengenkripsi password' });
        }

        pool.query(
            'UPDATE m_user SET pegawai = $1, username = $2, password = $3, id_role = $4 WHERE id = $5',
            [pegawai, username, hash, id_role, id],
            (updateErr) => {
                if (updateErr) {
                    console.error('Error updating data:', updateErr);
                    return response.status(500).json({ message: 'Gagal update data user' });
                }
                return response.status(200).json({ message: 'Data berhasil diupdate' });
            }
        );
    });
};

const delete_m_user = (request, response) => {
    const id = request.params.id;
    pool.query('DELETE FROM m_user WHERE id = $1', [id], (err) => {
        if (err) {
            console.error(err.message);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json({ message: 'Data berhasil dihapus' });
    });
};

// m_role
const get_m_role = (request, response) => {
    pool.query('SELECT * FROM role ORDER BY id ASC', (err, result) => {
        if (err) {
            console.error('Error fetching roles:', err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const add_m_role = (request, response) => {
    const { kode, nama } = request.body;
    pool.query('INSERT INTO role (kode, nama) VALUES ($1, $2)', [kode, nama], (err) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(201).json({ message: 'Data berhasil ditambahkan' });
    });
};

// login & logout
const login = (request, response) => {
    const { username, password } = request.body;

    if (!username || !password) {
        return response.status(400).json({
            status: 'error',
            message: 'Username dan password wajib diisi',
        });
    }

    const queryLogin = `
        SELECT u.*, r.kode AS role_kode, r.nama AS role_nama
        FROM m_user u
        LEFT JOIN role r ON u.id_role = r.id
        WHERE u.username = $1
    `;

    pool.query(queryLogin, [username], (err, result) => {
        if (err) {
            console.error('Error querying user:', err);
            return response.status(500).json({
                status: 'error',
                message: 'Terjadi kesalahan saat login',
            });
        }

        if (result.rows.length === 1) {
            const user = result.rows[0];

            bcrypt.compare(password, user.password, (compareErr, res) => {
                if (compareErr) {
                    console.error('Error comparing passwords:', compareErr);
                    return response.status(500).json({
                        status: 'error',
                        message: 'Terjadi kesalahan saat login',
                    });
                }

                if (res === true) {
                    const userData = {
                        user_id: user.id,
                        pegawai: user.pegawai,
                        username: user.username,
                        id_role: user.id_role,
                        role_kode: user.role_kode || null,
                        role_nama: user.role_nama || null,
                    };
                    const token = signToken(userData);
                    setAuthCookie(request, response, token);

                    return response.status(200).json({
                        status: 'success',
                        message: 'Login berhasil',
                        data: userData,
                    });
                }

                return response.status(401).json({
                    status: 'error',
                    message: 'Username atau password salah',
                });
            });
        } else {
            return response.status(401).json({
                status: 'error',
                message: 'Username atau password salah',
            });
        }
    });
};

const logout = (request, response) => {
    clearAuthCookie(request, response);
    return response.status(200).json({
        status: 'success',
        message: 'Logout berhasil',
    });
};

// transaksi penjualan
const save_transaksi = async (req, res) => {
    const client = await pool.connect();
    try {
        const { tanggal, id_customer, keterangan, detail } = req.body;

        if (!Array.isArray(detail) || detail.length === 0) {
            return res.status(400).json({ error: 'Detail transaksi tidak valid' });
        }

        await client.query('BEGIN');

        const queryTransaksi = `
            INSERT INTO t_transaksi (tanggal, id_customer, keterangan)
            VALUES ($1, $2, $3)
            RETURNING id, no_faktur
        `;
        const resultTransaksi = await client.query(queryTransaksi, [tanggal, id_customer, keterangan]);
        const transaksiId = resultTransaksi.rows[0].id;
        const noFaktur = `${transaksiId.toString().padStart(5, '0')}`;

        await client.query('UPDATE t_transaksi SET no_faktur = $1 WHERE id = $2', [noFaktur, transaksiId]);

        for (let i = 0; i < detail.length; i++) {
            const { id_barang, qty, harga, modal } = detail[i];
            const qtyNum = Number(qty);
            const hargaNum = Number(harga) || 0;
            const modalNum = Number(modal) || 0;
            const subtotal = qtyNum * hargaNum;

            const updatedItem = await client.query(
                `
                UPDATE m_item
                SET stok = stok - $1
                WHERE id = $2 AND COALESCE(stok, 0) >= $1
                RETURNING id, nama, stok
                `,
                [qtyNum, id_barang]
            );

            if (updatedItem.rows.length === 0) {
                const stokErr = new Error(`Stok barang ID ${id_barang} tidak mencukupi`);
                stokErr.statusCode = 400;
                throw stokErr;
            }

            await client.query(
                `
                INSERT INTO t_transaksi_detail (no_faktur, id_barang, qty, harga, subtotal, modal)
                VALUES ($1, $2, $3, $4, $5, $6)
                `,
                [noFaktur, id_barang, qtyNum, hargaNum, subtotal, modalNum]
            );
        }

        await client.query('COMMIT');
        return res.status(200).json({ message: 'Transaksi berhasil disimpan', no_faktur: noFaktur });
    } catch (error) {
        await client.query('ROLLBACK');
        if (error.statusCode === 400) {
            return res.status(400).json({ error: error.message });
        }
        console.error('Error saat menyimpan transaksi:', error);
        return res.status(500).json({ error: 'Gagal menyimpan transaksi' });
    } finally {
        client.release();
    }
};

// transaksi penerimaan
const trans_receipt = async (req, res) => {
    const client = await pool.connect();
    try {
        const { tanggal, keterangan, detail, id_supplier } = req.body;

        if (!Array.isArray(detail) || detail.length === 0) {
            return res.status(400).json({ error: 'Detail transaksi tidak valid' });
        }

        await client.query('BEGIN');

        const queryTransaksi = `
            INSERT INTO t_trans_receipt (tanggal, keterangan, id_supplier)
            VALUES ($1, $2, $3)
            RETURNING id, no_receipt
        `;
        const resultTransaksi = await client.query(queryTransaksi, [tanggal, keterangan, id_supplier]);
        const transaksiId = resultTransaksi.rows[0].id;
        const noReceipt = `${transaksiId.toString().padStart(5, '0')}`;

        await client.query('UPDATE t_trans_receipt SET no_receipt = $1 WHERE id = $2', [noReceipt, transaksiId]);

        for (let i = 0; i < detail.length; i++) {
            const { id_item, qty } = detail[i];
            const qtyNum = Number(qty);

            await client.query(
                `
                INSERT INTO t_trans_receipt_detail (id_receipt, id_item, qty)
                VALUES ($1, $2, $3)
                `,
                [noReceipt, id_item, qtyNum]
            );

            await client.query(
                `
                UPDATE m_item
                SET stok = stok + $1
                WHERE id = $2
                `,
                [qtyNum, id_item]
            );
        }

        await client.query('COMMIT');
        return res.status(200).json({ message: 'Transaksi berhasil disimpan', no_receipt: noReceipt });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error saat menyimpan transaksi:', error);
        return res.status(500).json({ error: 'Gagal menyimpan transaksi' });
    } finally {
        client.release();
    }
};

// transaksi retur dari penerimaan
const t_retur_receipt = async (req, res) => {
    const client = await pool.connect();
    try {
        const { tanggal, id_supplier, keterangan, detail } = req.body;

        if (!Array.isArray(detail) || detail.length === 0) {
            return res.status(400).json({ error: 'Detail retur receipt tidak valid' });
        }

        await client.query('BEGIN');

        const queryTransaksi = `
            INSERT INTO t_retur_receipt (tanggal, id_supplier, keterangan)
            VALUES ($1, $2, $3)
            RETURNING id, no_retur
        `;
        const resultTransaksi = await client.query(queryTransaksi, [tanggal, id_supplier, keterangan]);
        const transaksiId = resultTransaksi.rows[0].id;
        const noReturReceipt = `${transaksiId.toString().padStart(5, '0')}`;

        await client.query('UPDATE t_retur_receipt SET no_retur = $1 WHERE id = $2', [noReturReceipt, transaksiId]);

        for (let i = 0; i < detail.length; i++) {
            const { id_item, qty } = detail[i];
            const qtyNum = Number(qty);

            const updatedItem = await client.query(
                `
                UPDATE m_item
                SET stok = stok - $1
                WHERE id = $2 AND COALESCE(stok, 0) >= $1
                RETURNING id
                `,
                [qtyNum, id_item]
            );

            if (updatedItem.rows.length === 0) {
                const stokErr = new Error(`Stok barang ID ${id_item} tidak mencukupi untuk retur`);
                stokErr.statusCode = 400;
                throw stokErr;
            }

            await client.query(
                `
                INSERT INTO t_retur_receipt_detail (id_retur_receipt, id_item, qty)
                VALUES ($1, $2, $3)
                `,
                [noReturReceipt, id_item, qtyNum]
            );
        }

        await client.query('COMMIT');
        return res.status(200).json({ message: 'Transaksi Retur berhasil disimpan', no_retur: noReturReceipt });
    } catch (error) {
        await client.query('ROLLBACK');
        if (error.statusCode === 400) {
            return res.status(400).json({ error: error.message });
        }
        console.error('Error saat menyimpan transaksi retur:', error);
        return res.status(500).json({ error: 'Gagal menyimpan transaksi' });
    } finally {
        client.release();
    }
};

// transaksi retur dari penjualan / customer
const t_retur_sales = async (req, res) => {
    const client = await pool.connect();
    try {
        const { tanggal, id_customer, keterangan, detail } = req.body;

        if (!Array.isArray(detail) || detail.length === 0) {
            return res.status(400).json({ error: 'Detail retur sales tidak valid' });
        }

        await client.query('BEGIN');

        const queryTransaksi = `
            INSERT INTO t_retur_sales (tanggal, id_customer, keterangan)
            VALUES ($1, $2, $3)
            RETURNING id, no_retur
        `;
        const resultTransaksi = await client.query(queryTransaksi, [tanggal, id_customer, keterangan]);
        const transaksiId = resultTransaksi.rows[0].id;
        const noReturSales = `${transaksiId.toString().padStart(5, '0')}`;

        await client.query('UPDATE t_retur_sales SET no_retur = $1 WHERE id = $2', [noReturSales, transaksiId]);

        for (let i = 0; i < detail.length; i++) {
            const { id_item, qty } = detail[i];
            const qtyNum = Number(qty);

            await client.query(
                `
                INSERT INTO t_retur_sales_detail (id_retur_sales, id_item, qty)
                VALUES ($1, $2, $3)
                `,
                [noReturSales, id_item, qtyNum]
            );

            await client.query(
                `
                UPDATE m_item
                SET stok = stok + $1
                WHERE id = $2
                `,
                [qtyNum, id_item]
            );
        }

        await client.query('COMMIT');
        return res.status(200).json({ message: 'Transaksi Retur berhasil disimpan', no_retur: noReturSales });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error saat menyimpan transaksi retur:', error);
        return res.status(500).json({ error: 'Gagal menyimpan transaksi' });
    } finally {
        client.release();
    }
};

// report
const get_report_transaksi = (request, response) => {
    pool.query(pgqueri.get_report_transaksi, (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const get_report_trans_receipt = (request, response) => {
    pool.query(pgqueri.get_report_trans_receipt, (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const get_report_returSupplier = (request, response) => {
    pool.query(pgqueri.get_report_returSuppllier, (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const get_report_returCustomer = (request, response) => {
    pool.query(pgqueri.get_report_returCustomer, (err, result) => {
        if (err) {
            console.error(err);
            return response.status(500).json({ message: 'Internal Server Error' });
        }
        return response.status(200).json(result.rows);
    });
};

const get_riwayat_item = async (request, response) => {
    const id = parseInt(request.params.id, 10);
    if (Number.isNaN(id)) {
        return response.status(400).json({ message: 'ID item tidak valid' });
    }

    try {
        const itemResult = await pool.query(
            'SELECT id, kode, nama, stok, modal, hpp FROM m_item WHERE id = $1',
            [id]
        );

        if (itemResult.rows.length === 0) {
            return response.status(404).json({ message: 'Item tidak ditemukan' });
        }

        const [keluarResult, masukResult] = await Promise.all([
            pool.query(pgqueri.get_riwayat_keluar_item, [id]),
            pool.query(pgqueri.get_riwayat_masuk_item, [id]),
        ]);

        return response.status(200).json({
            item: itemResult.rows[0],
            keluar: keluarResult.rows,
            masuk: masukResult.rows,
        });
    } catch (error) {
        console.error('Error mengambil riwayat item:', error);
        return response.status(500).json({ message: 'Internal Server Error' });
    }
};

const get_stock_movement = async (request, response) => {
    try {
        const {
            id_item,
            jenis_mutasi,
            dateFrom,
            dateTo,
            search = '',
            page = 1,
            pageSize = 20,
        } = request.query;

        const itemId = id_item ? parseInt(id_item, 10) : null;
        if (id_item && Number.isNaN(itemId)) {
            return response.status(400).json({ message: 'ID item tidak valid' });
        }

        if (dateFrom && dateTo && String(dateFrom) > String(dateTo)) {
            return response.status(400).json({ message: 'Tanggal awal tidak boleh melebihi tanggal akhir' });
        }

        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const sizeNum = Math.min(200, Math.max(1, parseInt(pageSize, 10) || 20));
        const offset = (pageNum - 1) * sizeNum;
        const searchTerm = (search || '').toString().trim() || null;

        const startTs = dateFrom ? `${dateFrom} 00:00:00` : null;
        const endTs = dateTo ? `${dateTo} 23:59:59.999` : null;

        const filterParams = [
            itemId,
            jenis_mutasi || null,
            startTs,
            endTs,
        ];

        const [rowsRes, summaryRes] = await Promise.all([
            pool.query(pgqueri.get_stock_movement_paged, [
                ...filterParams,
                sizeNum,
                offset,
                searchTerm,
            ]),
            pool.query(pgqueri.get_stock_movement_summary, [
                ...filterParams,
                searchTerm,
            ]),
        ]);

        const rows = rowsRes.rows || [];
        const totalRows = rows.length > 0 ? Number(rows[0].total_rows) || 0 : 0;
        const summary = summaryRes.rows[0] || { total_masuk: 0, total_keluar: 0 };

        let saldoAwal = null;
        if (startTs && itemId) {
            const beforeRes = await pool.query(
                `
                SELECT sisa_stok
                FROM (${pgqueri.get_stock_movement_base}) sm
                WHERE sm.id_item = $1 AND sm.tgl_transaksi < $2
                ORDER BY sm.tgl_transaksi DESC, sm.prioritas_jenis DESC, sm.detail_id DESC
                LIMIT 1
                `,
                [itemId, startTs]
            );

            if (beforeRes.rows.length > 0) {
                saldoAwal = Number(beforeRes.rows[0].sisa_stok) || 0;
            } else if (rows.length > 0) {
                const first = rows[0];
                const deltaFirst = (Number(first.qty_masuk) || 0) - (Number(first.qty_keluar) || 0);
                saldoAwal = (Number(first.sisa_stok) || 0) - deltaFirst;
            } else {
                const itemRes = await pool.query(
                    'SELECT COALESCE(stok, 0)::bigint AS stok FROM m_item WHERE id = $1',
                    [itemId]
                );
                saldoAwal = itemRes.rows.length > 0 ? Number(itemRes.rows[0].stok) || 0 : 0;
            }
        }

        const cleanData = rows.map(({ total_rows, ...rest }) => rest);

        return response.status(200).json({
            page: pageNum,
            pageSize: sizeNum,
            total: totalRows,
            total_masuk: Number(summary.total_masuk) || 0,
            total_keluar: Number(summary.total_keluar) || 0,
            saldo_awal: saldoAwal,
            data: cleanData,
        });
    } catch (error) {
        console.error('Error mengambil stock movement:', error);
        return response.status(500).json({ message: 'Internal Server Error' });
    }
};

module.exports = {
    get_m_customer,
    add_m_customer,
    update_m_customer,
    delete_m_customer,
    get_m_supplier,
    add_m_supplier,
    update_m_supplier,
    delete_m_supplier,
    get_m_satuan,
    create_m_satuan,
    update_m_satuan,
    delete_m_satuan,
    get_m_jenis_item,
    create_m_jenis_item,
    update_m_jenis_item,
    delete_m_jenis_item,
    get_all_item,
    add_m_item,
    update_m_item,
    delete_m_item,
    get_m_user,
    add_m_user,
    update_m_user,
    delete_m_user,
    get_m_role,
    add_m_role,
    login,
    logout,
    save_transaksi,
    trans_receipt,
    t_retur_receipt,
    t_retur_sales,
    get_report_transaksi,
    get_report_trans_receipt,
    get_report_returSupplier,
    get_report_returCustomer,
    get_item_min5,
    get_riwayat_item,
    get_stock_movement,
};