const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const VueLoaderPlugin = require('vue-loader/lib/plugin');
var webpack = require('webpack');

const path = require('path');

const modeEnv = process.env.NODE_ENV === 'production' ? 'production' : 'development';
const CnameWebpackPlugin = require('cname-webpack-plugin');


module.exports = {
    mode: modeEnv,
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'main.[fullhash].bundle.js',
        // 舊的 md4 在 Node 17 以後不能用
        hashFunction: 'xxhash64',
        clean: true,
    },
    devServer: {
        static: path.join(__dirname, 'dist'),
        historyApiFallback: true,
    },
    module: {
        rules: [{
                test: /\.m?js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                }
            },
            {
                test: /\.vue$/,
                use: ['vue-loader']
            },
            {
                test: /\.css$/i,
                // use: [MiniCssExtractPlugin.loader, "css-loader"],
                use: ["style-loader", "css-loader"],
            },
            // {
            //     test: /\.png/,
            //     type: 'asset/resource'
            // },
            {
                //IMAGE LOADER
                test: /\.(jpe?g|png|gif|svg)$/i,
                loader: 'file-loader',
                options: { name: '[md5:hash:hex].[ext]' }
            },
            {
                test: /\.html$/,
                use: [
                    { loader: 'html-loader' }
                ]
            },
        ]
    },
    devtool: 'source-map',
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/base.html'
        }),
        // new MiniCssExtractPlugin({
        //     filename: 'main.[hash].css'
        // }),
        // new LodashWebpackPlugin(),
        new webpack.ProvidePlugin({
            $: 'jquery',
            jQuery: 'jquery'
        }),
        new webpack.EnvironmentPlugin({ SEAT_SERVER: '' }),
        new VueLoaderPlugin(),
        new CnameWebpackPlugin({
            domain: 'wkap.fun',
        }),
    ],
    resolve: {
        alias: {
            vue: 'vue/dist/vue.esm.js',
            '@': path.resolve('src'),
        },
        // roots: [path.resolve(__dirname, "fixtures")],
    }
}