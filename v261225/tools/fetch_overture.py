import duckdb,sys,time
R='2026-12-16.0'; B=(28.930,29.055,40.975,41.060)
th,ty,cols,name=sys.argv[1:5]
c=duckdb.connect(); c.execute("load httpfs; load spatial; set s3_region='us-west-2'; set threads=16; set http_timeout=60000; set http_retries=5")
t=time.time()
c.execute(f"""copy (select {cols} from read_parquet('s3://overturemaps-us-west-2/release/{R}/theme={th}/type={ty}/*',hive_partitioning=1)
 where bbox.xmin<{B[1]} and bbox.xmax>{B[0]} and bbox.ymin<{B[3]} and bbox.ymax>{B[2]}) to 'raw/{name}.parquet' (format parquet)""")
print(name,c.execute(f"select count(*) from 'raw/{name}.parquet'").fetchone(),round(time.time()-t))
