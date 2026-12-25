import rasterio,numpy as np,sys
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds
from rasterio.enums import Resampling
# local grid: EPSG:4326 raster, resampled later
B=(28.930,40.975,29.055,41.060)
def grab(url,W,H,out,bands=None,res=Resampling.bilinear):
    with rasterio.open(url) as s, WarpedVRT(s,crs='EPSG:4326',transform=from_bounds(*B,W,H),width=W,height=H,resampling=res) as v:
        a=v.read(bands) if bands else v.read()
        np.save(out,a); print(out,a.shape,a.min(),a.max())
S='https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/35/T/PF/2025/7/S2A_35TPF_20250722_0_L2A/'
grab(S+'TCI.tif',1050,945,'raw/tci.npy')
grab(S+'B08.tif',1050,945,'raw/nir.npy'); grab(S+'B04.tif',1050,945,'raw/red.npy')
grab('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N41_00_E028_00_DEM/Copernicus_DSM_COG_10_N41_00_E028_00_DEM.tif',450,306,'raw/dem28n.npy')
