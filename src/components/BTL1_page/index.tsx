import { Header } from "../header"
import Member from "../member"

export default function BTL1(){
    return (
        <>
        <Header title="BTL1 - Học máy với data dạng bảng (tabular data)" subs={[]} />
        <Member />

        <section className="section">
        <h2 className="section-title">Dataset</h2>
        <p>dataset chosen is over 10k entries of various car models&#39; features, used to predict car prices.</p>
        <p>The dataset is publicly available at <a href="https://www.kaggle.com/datasets/CooperUnion/cardataset/data">this kaggle link</a>.</p>
        </section>

        <section className="section">
        <h2 className="section-title">Traditional ML Pipeline</h2>
        <h3 id="-eda-"><em>EDA</em></h3>
        <h4 id="-general-info-"><em>General info</em></h4>
        <p>The dataset has 11914 entries, with 15 feature collumns. With 8 categorical columns and 8 number columns.</p>
        <pre><code className="lang-python"><span className="hljs-selector-tag">df</span><span className="hljs-selector-class">.info</span>()
        </code></pre>
        <pre><code>RangeIndex:<span className="hljs-number"> 11914 </span>entries,<span className="hljs-number"> 0 </span>to 11913
        Data columns (total<span className="hljs-number"> 16 </span>columns):
        <span className="hljs-comment">#   Column             Non-Null Count  Dtype  </span>
        ---  ------             --------------  -----  
        <span className="hljs-number"> 0 </span>  make              <span className="hljs-number"> 11914 </span>non-null  object 
        <span className="hljs-number"> 1 </span>  model             <span className="hljs-number"> 11914 </span>non-null  object 
        <span className="hljs-number"> 2 </span>  year              <span className="hljs-number"> 11914 </span>non-null  int64  
        <span className="hljs-number"> 3 </span>  engine_fuel_type  <span className="hljs-number"> 11911 </span>non-null  object 
        <span className="hljs-number"> 4 </span>  engine_hp         <span className="hljs-number"> 11845 </span>non-null  float64
        <span className="hljs-number"> 5 </span>  engine_cylinders  <span className="hljs-number"> 11884 </span>non-null  float64
        <span className="hljs-number"> 6 </span>  transmission_type <span className="hljs-number"> 11914 </span>non-null  object 
        <span className="hljs-number"> 7 </span>  driven_wheels     <span className="hljs-number"> 11914 </span>non-null  object 
        <span className="hljs-number"> 8 </span>  number_of_doors   <span className="hljs-number"> 11908 </span>non-null  float64
        <span className="hljs-number"> 9 </span>  market_category   <span className="hljs-number"> 8172 </span>non-null   object 
        <span className="hljs-number"> 10 </span> vehicle_size      <span className="hljs-number"> 11914 </span>non-null  object 
        <span className="hljs-number"> 11 </span> vehicle_style     <span className="hljs-number"> 11914 </span>non-null  object 
        <span className="hljs-number"> 12 </span> highway_mpg       <span className="hljs-number"> 11914 </span>non-null  int64  
        <span className="hljs-number"> 13 </span> city_mpg          <span className="hljs-number"> 11914 </span>non-null  int64  
        <span className="hljs-number"> 14 </span> popularity        <span className="hljs-number"> 11914 </span>non-null  int64  
        <span className="hljs-number"> 15 </span> msrp              <span className="hljs-number"> 11914 </span>non-null  int64  
        dtypes: float64(3), int64(5), object(8)
        </code></pre><p>All of the null data is in the feature &quot;market_category&quot; which specifies which market the car is sold in.</p>
        <pre><code className="lang-python">duplicate_rows_df = df[df.duplicated()]
        <span className="hljs-function"><span className="hljs-title">print</span><span className="hljs-params">(<span className="hljs-string">"number of duplicate rows: "</span>, duplicate_rows_df.shape)</span></span>
        </code></pre>
        <p>This code yields 715 duplicated values.</p>
        <h4 id="-data-distribution-"><em>Data distribution</em></h4>
        <pre><code className="lang-python"><span className="hljs-selector-tag">df</span><span className="hljs-selector-class">.describe</span>()<span className="hljs-selector-class">.T</span>
        </code></pre>
        <table>
        <thead>
        <tr>
        <th>index</th>
        <th>count</th>
        <th>mean</th>
        <th>std</th>
        <th>min</th>
        <th>25%</th>
        <th>50%</th>
        <th>75%</th>
        <th>max</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td>number_of_doors</td>
        <td>11908</td>
        <td>3.436</td>
        <td>0.881</td>
        <td>2</td>
        <td>2</td>
        <td>4</td>
        <td>4</td>
        <td>4</td>
        </tr>
        <tr>
        <td>engine_cylinders</td>
        <td>11884</td>
        <td>5.629</td>
        <td>1.781</td>
        <td>0</td>
        <td>4</td>
        <td>6</td>
        <td>6</td>
        <td>16</td>
        </tr>
        <tr>
        <td>city_mpg</td>
        <td>11914</td>
        <td>19.733</td>
        <td>8.988</td>
        <td>7</td>
        <td>16</td>
        <td>18</td>
        <td>22</td>
        <td>137</td>
        </tr>
        <tr>
        <td>highway_mpg</td>
        <td>11914</td>
        <td>26.637</td>
        <td>8.863</td>
        <td>12</td>
        <td>22</td>
        <td>26</td>
        <td>30</td>
        <td>354</td>
        </tr>
        <tr>
        <td>engine_hp</td>
        <td>11845</td>
        <td>249.386</td>
        <td>109.192</td>
        <td>55</td>
        <td>170</td>
        <td>227</td>
        <td>300</td>
        <td>1001</td>
        </tr>
        <tr>
        <td>popularity</td>
        <td>11914</td>
        <td>1554.911</td>
        <td>1441.855</td>
        <td>2</td>
        <td>549</td>
        <td>1385</td>
        <td>2009</td>
        <td>5657</td>
        </tr>
        <tr>
        <td>year</td>
        <td>11914</td>
        <td>2010.384</td>
        <td>7.580</td>
        <td>1990</td>
        <td>2007</td>
        <td>2015</td>
        <td>2016</td>
        <td>2017</td>
        </tr>
        <tr>
        <td>msrp</td>
        <td>11914</td>
        <td>40594.737</td>
        <td>60109.104</td>
        <td>2000</td>
        <td>21000</td>
        <td>29995</td>
        <td>42231.25</td>
        <td>2065902</td>
        </tr>
        </tbody>
        </table>
        <p>Summary:</p>
        <ul>
        <li>The dataset has car models make from 1990 to 2017.</li>
        <li>The average price for a car is 40594.737 with a lot fo variance.</li>
        <li>Cars have a wide range of popularity, from 2 to 5657.</li>
        <li>Most features have a lot of variance.</li>
        </ul>
        <p>Graphing the distribution of column &quot;msrp&quot; yeilds: </p>
        <pre><code className="lang-python">fig1 = px.<span className="hljs-built_in">histogram</span>(df, x=<span className="hljs-string">"msrp"</span>, nbins=<span className="hljs-number">50</span>, <span className="hljs-built_in">title</span>=<span className="hljs-string">"MSRP Distribution"</span>)
        fig1.<span className="hljs-built_in">show</span>()
        </code></pre>
        <p><img src="plots/msrp_before.png" alt=""/></p>
        <p>The conclusions are:</p>
        <ul>
        <li>The data is very right skewed.</li>
        <li>A lot of values are from 0 - 100k.</li>
        </ul>
        <p>We decided to do IRQ in the preprocessing step to remove outliers and also reduce this skew-ness.</p>
        <h4 id="-data-relationship-"><em>Data relationship</em></h4>
        <p>We expore the numerical features&#39; relationship with &#39;msrp_log&#39; though fitting it to a polynomial model with degree 1, 2 and 3:</p>
        <p><img src="plots/n_door_poly_fit.png" alt=""/></p>
        <p><img src="plots/year_poly_fit.png" alt=""/>
        <img src="plots/city_poly_fit.png" alt=""/>
        <img src="plots/engine_cyllinder_poly_fit.png" alt=""/>
        <img src="plots/engine_hp_poly_fit.png" alt=""/>
        <img src="plots/highway_poly_fit.png" alt=""/></p>
        <p>The conclusions are:</p>
        <ul>
        <li>A lot of features are non-polynomial, some of them are very skewed, like the number of doors.</li>
        <li>Year and engine horse power are quite close to the polynomial, while still have a very high degree of error.</li>
        </ul>
        <p>This is a heatmap showing the correlation between each variable, with 1 being very correlated.</p>
        <pre><code className="lang-python"><span className="hljs-attr">c_table</span> = df_nums.corr()
        <span className="hljs-attr">fig4</span> = px.imshow(c_table, <span className="hljs-attr">text_auto=True,</span> <span className="hljs-attr">color_continuous_scale='RdBu_r',</span> <span className="hljs-attr">title='Correlation</span> Heatmap', <span className="hljs-attr">width=800,</span> <span className="hljs-attr">height=800)</span>
        fig4.update_traces(<span className="hljs-attr">textfont_size=9.5)</span>
        fig4.show()
        </code></pre>
        <p><img src="plots/corr_heatmap.png" alt=""/></p>
        <h3 id="-preprocessing-"><em>Preprocessing</em></h3>
        <p>Our group drops all null and duplicated entries, then apply IQR to reduces outliers in the data:</p>
        <pre><code className="lang-python"><span className="hljs-attr">Q1</span> = df[<span className="hljs-string">"msrp"</span>].quantile(<span className="hljs-number">0.25</span>)
        <span className="hljs-attr">Q3</span> = df[<span className="hljs-string">"msrp"</span>].quantile(<span className="hljs-number">0.75</span>)
        <span className="hljs-attr">IQR</span> = Q3 - Q1

        <span className="hljs-attr">df</span> = df[df[<span className="hljs-string">"msrp"</span>].between(Q1 - <span className="hljs-number">1.5</span>*IQR, Q3 + <span className="hljs-number">1.5</span>*IQR)]
        </code></pre>
        <p>This reduces the number of entries to 10146, still over 10k.</p>
        <p>IQR also reduces skew-ness in the data:
        <img src="plots/msrp_after_irq.png" alt=""/></p>
        <h3 id="train-and-test-traditional-regression-models">Train and test traditional regression models</h3>
        <h4 id="-hyper-parameters-"><em>Hyper-parameters</em></h4>
        <ul>
        <li>precision : Controls how the output is printed, currently 7 digits.</li>
        <li>pca : n_components for PCA, currently 90%</li>
        <li>test ratio : ratio of the test size, currently 20%</li>
        <li>scaler : uses standard or MinMaxScaler, currently stanard</li>
        </ul>
        <h4 id="-preprocessor-"><em>Preprocessor</em></h4>
        <p>The data is split into 2 parts, numeric and categorical. </p>
        <ul>
        <li>Numeric data is scaled using either standard scaler or min-max scaler, confurable as a hyperparameter</li>
        <li>Categorical data is encoded using onehot encoder</li>
        </ul>
        <pre><code className="lang-python"><span className="hljs-keyword">if</span>(_scaler == <span className="hljs-string">"standard"</span>) :
        <span className="hljs-type">num_pipe</span> = Pipeline([
            (<span className="hljs-symbol">'imputer</span>', SimpleImputer(strategy=<span className="hljs-symbol">'median</span>')),
            (<span className="hljs-symbol">'scaler</span>', StandardScaler())
        ])
        <span className="hljs-keyword">else</span> :
        <span className="hljs-type">num_pipe</span> = Pipeline([
            (<span className="hljs-symbol">'imputer</span>', SimpleImputer(strategy=<span className="hljs-symbol">'median</span>')),
            (<span className="hljs-symbol">'scaler</span>', MinMaxScaler(feature_range=(<span className="hljs-number">0</span>,<span className="hljs-number">1</span>)))
        ])

        cat_pipe = Pipeline([
            (<span className="hljs-symbol">'imputer</span>', SimpleImputer(strategy=<span className="hljs-symbol">'most_frequent</span>')),
            (<span className="hljs-symbol">'encoder</span>', OneHotEncoder(handle_unknown=<span className="hljs-symbol">'ignore</span>'))
        ])

        preprocessor = ColumnTransformer([
            (<span className="hljs-symbol">'num</span>', num_pipe, num_cols),
            (<span className="hljs-symbol">'cat</span>', cat_pipe, cat_cols)
        ])
        </code></pre>
        <h4 id="-models-"><em>Models</em></h4>
        <p>Our group fit the data to these models:</p>
        <ul>
        <li>Linear regression</li>
        <li>Lasso regression</li>
        <li>Logistic regression</li>
        <li>Random forrest regression, n = 50 and 100</li>
        <li>Support vector regression</li>
        <li>KNN regressor, k = 5, 10, and 50</li>
        </ul>
        <h4 id="-results-"><em>Results</em></h4>
        <p><img src="plots/linear.png" alt=""/>
        <img src="plots/lasso.png" alt=""/>
        <img src="plots/logistic.png" alt=""/>
        <img src="plots/random_forest_50.png" alt=""/>
        <img src="plots/random_forest_100.png" alt=""/>
        <img src="plots/SVR.png" alt=""/>
        <img src="plots/KNN_5.png" alt=""/>
        <img src="plots/KNN_10.png" alt=""/>
        <img src="plots/KNN_50.png" alt=""/></p>
        <table>
        <thead>
        <tr>
        <th>model</th>
        <th>train_mse</th>
        <th>train_r2</th>
        <th>test_mse</th>
        <th>test_r2</th>
        </tr>
        </thead>
        <tbody>
        <tr>
        <td>Linear Regression</td>
        <td>4.539609e+07</td>
        <td>4.539609e+07</td>
        <td>4.541036e+07</td>
        <td>0.8200782</td>
        </tr>
        <tr>
        <td>Lasso Regression</td>
        <td>4.539609e+07</td>
        <td>4.539609e+07</td>
        <td>4.541033e+07</td>
        <td>0.8200783</td>
        </tr>
        <tr>
        <td>Logistic Regression</td>
        <td>4.543764e+07</td>
        <td>4.543764e+07</td>
        <td>5.003081e+07</td>
        <td>0.8017714</td>
        </tr>
        <tr>
        <td>Random Forest Regressor, n=50</td>
        <td>5.11082e+06</td>
        <td>5.11082e+06</td>
        <td>1.589508e+07</td>
        <td>0.9370216</td>
        </tr>
        <tr>
        <td>Random Forest Regressor, n=100</td>
        <td>5.031674e+06</td>
        <td>5.031674e+06</td>
        <td>1.609901e+07</td>
        <td>0.9362136</td>
        </tr>
        <tr>
        <td>Support Vector Regressor</td>
        <td>2.444992e+08</td>
        <td>2.444992e+08</td>
        <td>2.433881e+08</td>
        <td>0.03566441</td>
        </tr>
        <tr>
        <td>KNN Regressor, k=5</td>
        <td>1.186902e+07</td>
        <td>1.186902e+07</td>
        <td>2.042296e+07</td>
        <td>0.9190815</td>
        </tr>
        <tr>
        <td>KNN Regressor, k=10</td>
        <td>1.743508e+07</td>
        <td>1.743508e+07</td>
        <td>2.193432e+07</td>
        <td>0.9130934</td>
        </tr>
        <tr>
        <td>KNN Regressor, k=50</td>
        <td>3.452275e+07</td>
        <td>3.452275e+07</td>
        <td>3.51762e+07</td>
        <td>0.8606273</td>
        </tr>
        </tbody>
        </table>
        <p>Summary</p>
        <ul>
        <li><p>Random Forest (n=50) achieves the best generalization (lowest test mean squared error - MSE), even outperforming the n=100 version. This suggests more trees does not always improve test performance and could slightly overfit on this dataset.</p>
        </li>
        <li><p>KNN shows decreasing performance as k increases, which is consistent with the model becoming too smooth (high bias). k=5 is the best among the three tested.</p>
        </li>
        <li><p>Support Vector Regressor performs very poorly on this dataset, withvery low R², visibly on the graph as basically a constant, possibly due to sensitivity to hyperparameters.</p>
        </li>
        <li><p>Linear and Lasso Regression perform nearly identically, suggesting L1 regularization is not having much effect — likely because there exists too many small-contributing features.</p>
        </li>
        <li><p>Logistic Regression is not appropriate for this dataset (unsurprisingly has worse MSE and R²).</p>
        </li>
        <li><p>Random Forest models dramatically outperform linear methods — implying the target has significant non-linear relationships that tree ensembles capture well.</p>
        </li>
        <li><p>Training MSE for Random Forest is much lower than other models, which shows its capacity to fit the training data well without huge overfitting (given its strong test R²).</p>
        </li>
        </ul>
        </section>
        </>
    )
}