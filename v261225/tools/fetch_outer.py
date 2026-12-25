import rasterio,numpy as np
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds
from rasterio.enums import Resampling
from PIL import Image
B=(28.78,40.86,29.22,41.18);W,H=370,356
tot=np.full((H,W),np.nan,'f4')
for n in (40,41):
  for e in (28,29):
    u=f'https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N{n}_00_E0{e}_00_DEM/Copernicus_DSM_COG_10_N{n}_00_E0{e}_00_DEM.tif'
    with rasterio.open(u) as s, WarpedVRT(s,crs='EPSG:4326',transform=from_bounds(*B,W,H),width=W,height=H,resampling=Resampling.average,nodata=-9999) as v:
        a=v.read(1); tot=np.where((a>-9000)&np.isnan(tot),a,tot)
np.save('raw/dem_outer.npy',np.nan_to_num(tot))
S='https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/35/T/PF/2025/7/S2A_35TPF_20250722_0_L2A/TCI.tif'
with rasterio.open(S) as s, WarpedVRT(s,crs='EPSG:4326',transform=from_bounds(*B,2048,2048),width=2048,height=2048,resampling=Resampling.average) as v:
    a=v.read(); Image.fromarray(a.transpose(1,2,0)).save('raw/sat_outer.jpg',quality=85)
